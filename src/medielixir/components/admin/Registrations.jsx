import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { REGISTRATION_STATUSES, fmtDate, matches } from "../../utils/helpers.js";
import { useLookups } from "../../utils/useLookups.js";
import DataTable from "../common/DataTable.jsx";
import { Button, Card, IconButton, PageHeader, SearchInput, Select, StatusBadge } from "../common/ui.jsx";

export default function Registrations() {
  const { registrations, sessions, params, setRegistrationStatus, navigate, toast, log, confirm } = useApp();
  const look = useLookups();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [sessionId, setSessionId] = useState(params.sessionId || "All");
  const [selected, setSelected] = useState([]);

  const rows = registrations
    .map((r) => ({ ...r, doctor: look.doctor[r.doctorId], session: look.session[r.sessionId] }))
    .filter((r) => r.doctor && r.session)
    .filter((r) => matches(q, r.doctor.name, r.doctor.email, r.session.title, r.doctor.specialization) && (status === "All" || r.status === status) && (sessionId === "All" || r.sessionId === sessionId))
    .sort((a, b) => b.date.localeCompare(a.date));

  const pendingIds = rows.filter((r) => r.status === "Pending").map((r) => r.id);
  const selectedPending = selected.filter((id) => pendingIds.includes(id));
  const update = (r, next) => {
    setRegistrationStatus(r.id, next);
    log(`${next} registration of ${r.doctor.name} for “${r.session.title}”`);
    toast(`Registration ${next.toLowerCase()}.`);
  };
  const bulkApprove = () => {
    const ids = selectedPending.length ? selectedPending : pendingIds;
    confirm({
      title: "Approve registrations?", confirmLabel: `Approve ${ids.length}`,
      message: `${ids.length} pending registration${ids.length === 1 ? "" : "s"} will be approved. The doctors will be able to join their sessions.`,
      onConfirm: () => {
        setRegistrationStatus(ids, "Approved");
        setSelected([]);
        log(`Bulk approved ${ids.length} registrations`);
        toast(`${ids.length} registration${ids.length === 1 ? "" : "s"} approved.`);
      },
    });
  };

  const columns = [
    {
      key: "select",
      label: (
        <input
          type="checkbox" className="size-4 accent-primary" aria-label="Select all pending registrations"
          checked={pendingIds.length > 0 && selectedPending.length === pendingIds.length}
          onChange={(e) => setSelected(e.target.checked ? pendingIds : [])}
        />
      ),
      render: (r) => (
        <input
          type="checkbox" className="size-4 accent-primary" aria-label={`Select registration of ${r.doctor.name}`}
          disabled={r.status !== "Pending"} checked={selected.includes(r.id)}
          onChange={(e) => setSelected((s) => (e.target.checked ? [...s, r.id] : s.filter((x) => x !== r.id)))}
        />
      ),
    },
    { key: "doctor", label: "Doctor Name", sort: (r) => r.doctor.name, render: (r) => <span className="font-semibold whitespace-nowrap text-foreground">{r.doctor.name}</span> },
    { key: "session", label: "Session Name", sort: (r) => r.session.title, render: (r) => <span className="block max-w-64 truncate" title={r.session.title}>{r.session.title}</span> },
    { key: "date", label: "Registration Date", sort: (r) => r.date, render: (r) => <span className="whitespace-nowrap">{fmtDate(r.date)}</span> },
    { key: "email", label: "Email", render: (r) => r.doctor.email },
    { key: "specialization", label: "Specialization", sort: (r) => r.doctor.specialization, render: (r) => <span className="whitespace-nowrap">{r.doctor.specialization}</span> },
    { key: "status", label: "Status", sort: (r) => r.status, render: (r) => <StatusBadge status={r.status} /> },
    {
      key: "actions", label: "Actions",
      render: (r) => (
        <div className="flex items-center">
          <IconButton icon="check" tone="success" label={`Approve registration of ${r.doctor.name}`} disabled={r.status === "Approved"} onClick={() => update(r, "Approved")} />
          <IconButton icon="x" tone="danger" label={`Reject registration of ${r.doctor.name}`} disabled={r.status === "Rejected"} onClick={() => update(r, "Rejected")} />
          <IconButton icon="slash" label={`Cancel registration of ${r.doctor.name}`} disabled={r.status === "Cancelled"} onClick={() => update(r, "Cancelled")} />
          <IconButton icon="user" tone="primary" label={`View profile of ${r.doctor.name}`} onClick={() => navigate("doctors", { doctorId: r.doctorId })} />
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Registrations" subtitle="Review and manage doctor registrations for every session.">
        <Button icon="checkCircle" variant="success" disabled={!pendingIds.length} onClick={bulkApprove}>
          {selectedPending.length ? `Bulk Approve (${selectedPending.length})` : `Bulk Approve All Pending (${pendingIds.length})`}
        </Button>
      </PageHeader>
      <Card padded={false}>
        <div className="grid gap-3 border-b border-border p-4 sm:grid-cols-3">
          <SearchInput value={q} onChange={setQ} placeholder="Search doctor, email or session" />
          <Select label="Filter by registration status" value={status} onChange={setStatus} options={[{ value: "All", label: "All statuses" }, ...REGISTRATION_STATUSES]} />
          <Select label="Filter by session" value={sessionId} onChange={setSessionId} options={[{ value: "All", label: "All sessions" }, ...sessions.map((s) => ({ value: s.id, label: s.title }))]} />
        </div>
        <DataTable key={`${q}${status}${sessionId}`} columns={columns} rows={rows} minWidth="min-w-[1100px]" empty={{ icon: "clipboard", title: "No registrations found", text: "Registrations appear here when doctors sign up for sessions." }} />
      </Card>
    </div>
  );
}
