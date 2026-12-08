import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { downloadCSV } from "../../utils/csvExport.js";
import { fetchMeetAttendance } from "../../utils/googleMeet.js";
import { fmtDate, matches, pct, today } from "../../utils/helpers.js";
import { useLookups } from "../../utils/useLookups.js";
import DataTable from "../common/DataTable.jsx";
import Icon from "../common/Icon.jsx";
import { Avatar, Button, Card, DemoNote, EmptyState, Modal, PageHeader, SearchInput, Select, StatCard, StatusBadge } from "../common/ui.jsx";

function ImportModal({ session, doctorIds, onClose }) {
  const { markAttendance, toast, log } = useApp();
  const look = useLookups();
  const [step, setStep] = useState("idle");
  const [result, setResult] = useState([]);

  const run = async () => {
    setStep("loading");
    setResult(await fetchMeetAttendance(doctorIds));
    setStep("preview");
  };
  const apply = () => {
    result.forEach((r) => markAttendance(session.id, r.doctorId, r.status, "Meet import (demo)"));
    log(`Imported demo Google Meet attendance for “${session.title}”`);
    toast(`Attendance updated for ${result.length} doctors.`);
    onClose();
  };

  return (
    <Modal
      title="Import Google Meet Attendance"
      onClose={onClose}
      footer={
        <>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          {step === "idle" && <Button icon="download" disabled={!doctorIds.length} onClick={run}>Start demo import</Button>}
          {step === "preview" && <Button icon="check" onClick={apply}>Apply attendance</Button>}
        </>
      }
    >
      <DemoNote>This import is simulated. No attendance is retrieved from Google — sample results are generated so you can try the workflow.</DemoNote>
      <p className="mt-4 text-sm text-muted-foreground">Session: <span className="font-semibold text-foreground">{session.title}</span></p>
      {step === "idle" && <p className="mt-2 text-sm text-muted-foreground">{doctorIds.length ? `${doctorIds.length} approved doctors will be checked against the sample meeting report.` : "This session has no approved registrations to import attendance for."}</p>}
      {step === "loading" && (
        <div className="flex items-center gap-3 py-8 text-sm font-medium text-foreground" role="status">
          <span className="size-5 animate-spin rounded-full border-2 border-border border-t-primary" />
          Reading the sample meeting report…
        </div>
      )}
      {step === "preview" && (
        <ul className="mt-4 divide-y divide-border rounded-xl border border-border">
          {result.map((r) => (
            <li key={r.doctorId} className="flex items-center justify-between gap-3 px-4 py-2.5">
              <span className="min-w-0 truncate text-sm font-medium">{look.doctor[r.doctorId]?.name}</span>
              <StatusBadge status={r.status} />
            </li>
          ))}
        </ul>
      )}
    </Modal>
  );
}

export default function Attendance() {
  const { sessions, registrations, attendance, params, markAttendance, toast } = useApp();
  const look = useLookups();
  const [selectedId, setSelectedId] = useState(params.sessionId || null);
  const [filter, setFilter] = useState("All");
  const [q, setQ] = useState("");
  const [importing, setImporting] = useState(false);

  const summary = sessions
    .map((s) => {
      const approved = registrations.filter((r) => r.sessionId === s.id && r.status === "Approved");
      const records = attendance.filter((a) => a.sessionId === s.id && approved.some((r) => r.doctorId === a.doctorId));
      const attended = records.filter((a) => a.status === "Present").length;
      const absent = records.filter((a) => a.status === "Absent").length;
      return { ...s, registered: approved.length, attended, absent, rate: pct(attended, approved.length) };
    })
    .filter((s) => s.registered > 0 || ["Live", "Completed"].includes(s.status))
    .sort((a, b) => b.date.localeCompare(a.date));

  const exportSummary = () => {
    const rows = summary.filter((s) => filter === "All" || s.id === filter);
    downloadCSV(`medielixir-attendance-${today()}.csv`, [
      { label: "Session Name", value: (s) => s.title },
      { label: "Session Date", value: (s) => s.date },
      { label: "Registered Doctors", value: (s) => s.registered },
      { label: "Attended Doctors", value: (s) => s.attended },
      { label: "Absent Doctors", value: (s) => s.absent },
      { label: "Attendance Percentage", value: (s) => `${s.rate}%` },
    ], rows);
    toast("Attendance report exported.", "info");
  };

  const session = summary.find((s) => s.id === selectedId) || sessions.find((s) => s.id === selectedId);
  if (session) {
    const people = registrations
      .filter((r) => r.sessionId === session.id && r.status === "Approved")
      .map((r) => {
        const rec = attendance.find((a) => a.sessionId === session.id && a.doctorId === r.doctorId);
        return { id: r.doctorId, doctor: look.doctor[r.doctorId], status: rec?.status || "Not marked", source: rec?.source || "—" };
      })
      .filter((p) => p.doctor && matches(q, p.doctor.name, p.doctor.email, p.doctor.specialization));
    const allIds = registrations.filter((r) => r.sessionId === session.id && r.status === "Approved").map((r) => r.doctorId);
    const present = people.filter((p) => p.status === "Present").length;
    const absent = people.filter((p) => p.status === "Absent").length;

    return (
      <div>
        <button type="button" onClick={() => setSelectedId(null)} className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          <Icon name="chevronLeft" size={16} /> Back to attendance history
        </button>
        <PageHeader title={session.title} subtitle={`${fmtDate(session.date)} · ${session.speaker}`}>
          <Button variant="outline" icon="download" onClick={() => setImporting(true)}>Import Google Meet Attendance</Button>
          <Button
            variant="outline" icon="file"
            onClick={() => {
              downloadCSV(`attendance-${session.id}-${today()}.csv`, [
                { label: "Doctor Name", value: (p) => p.doctor.name },
                { label: "Email", value: (p) => p.doctor.email },
                { label: "Specialization", value: (p) => p.doctor.specialization },
                { label: "Attendance", value: (p) => p.status },
                { label: "Source", value: (p) => p.source },
              ], people);
              toast("Session attendance exported.", "info");
            }}
          >
            Export
          </Button>
        </PageHeader>
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <StatCard icon="users" label="Registered Doctors" value={allIds.length} />
          <StatCard icon="checkCircle" label="Attended" value={present} tone="emerald" />
          <StatCard icon="x" label="Absent" value={absent} tone="warning" />
          <StatCard icon="activity" label="Attendance" value={`${pct(present, allIds.length)}%`} tone="navy" />
        </div>
        <Card className="mt-6" padded={false}>
          <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
            <SearchInput value={q} onChange={setQ} placeholder="Search doctors" className="sm:w-72" />
            <Button variant="success" size="sm" icon="check" disabled={!allIds.length} onClick={() => { allIds.forEach((id) => markAttendance(session.id, id, "Present")); toast("All doctors marked present."); }}>Mark all present</Button>
          </div>
          {people.length ? (
            <ul>
              {people.map((p) => (
                <li key={p.id} className="flex flex-col gap-3 border-b border-border px-5 py-3 last:border-0 sm:flex-row sm:items-center">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <Avatar name={p.doctor.name} src={p.doctor.avatar} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{p.doctor.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{p.doctor.specialization} · {p.source === "—" ? "Not yet marked" : `Marked: ${p.source}`}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={p.status} />
                    <Button size="sm" variant={p.status === "Present" ? "success" : "outline"} aria-pressed={p.status === "Present"} onClick={() => markAttendance(session.id, p.id, "Present")}>Present</Button>
                    <Button size="sm" variant={p.status === "Absent" ? "danger" : "outline"} aria-pressed={p.status === "Absent"} onClick={() => markAttendance(session.id, p.id, "Absent")}>Absent</Button>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState icon="users" title="No approved doctors to show" text="Attendance can be marked once registrations for this session are approved." />
          )}
        </Card>
        {importing && <ImportModal session={session} doctorIds={allIds} onClose={() => setImporting(false)} />}
      </div>
    );
  }

  const rows = summary.filter((s) => filter === "All" || s.id === filter);
  const columns = [
    { key: "title", label: "Session Name", sort: (s) => s.title, render: (s) => <button type="button" onClick={() => setSelectedId(s.id)} className="block max-w-72 truncate text-left font-semibold text-foreground hover:text-primary">{s.title}</button> },
    { key: "date", label: "Session Date", sort: (s) => s.date, render: (s) => <span className="whitespace-nowrap">{fmtDate(s.date)}</span> },
    { key: "registered", label: "Registered", sort: (s) => s.registered },
    { key: "attended", label: "Attended", sort: (s) => s.attended },
    { key: "absent", label: "Absent", sort: (s) => s.absent },
    {
      key: "rate", label: "Attendance %", sort: (s) => s.rate,
      render: (s) => (
        <div className="flex items-center gap-2">
          <div className="h-2 w-20 overflow-hidden rounded-full bg-muted"><div className="h-full rounded-full bg-emerald" style={{ width: `${s.rate}%` }} /></div>
          <span className="font-bold text-navy">{s.rate}%</span>
        </div>
      ),
    },
    { key: "actions", label: "Actions", render: (s) => <Button size="sm" variant="outline" icon="edit" onClick={() => setSelectedId(s.id)}>Mark attendance</Button> },
  ];

  return (
    <div>
      <PageHeader title="Attendance Management" subtitle="Track who attended each session and correct attendance by hand.">
        <Button variant="outline" icon="download" onClick={exportSummary}>Export Attendance Report</Button>
      </PageHeader>
      <Card padded={false}>
        <div className="border-b border-border p-4 sm:max-w-sm">
          <Select label="Filter attendance by session" value={filter} onChange={setFilter} options={[{ value: "All", label: "All sessions" }, ...summary.map((s) => ({ value: s.id, label: s.title }))]} />
        </div>
        <DataTable key={filter} columns={columns} rows={rows} minWidth="min-w-[900px]" empty={{ icon: "clipboard", title: "No attendance to show", text: "Sessions appear here once they have approved registrations." }} />
      </Card>
    </div>
  );
}
