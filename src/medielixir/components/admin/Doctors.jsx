import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { downloadCSV } from "../../utils/csvExport.js";
import { SPECIALTIES, fmtDate, fmtDuration, matches, today } from "../../utils/helpers.js";
import { useLookups } from "../../utils/useLookups.js";
import DataTable from "../common/DataTable.jsx";
import Icon from "../common/Icon.jsx";
import { Avatar, Button, Card, EmptyState, IconButton, PageHeader, SearchInput, Select, StatCard, StatusBadge } from "../common/ui.jsx";
import FormModal from "../modals/FormModal.jsx";

const FIELDS = [
  { name: "name", label: "Doctor Name", required: true, placeholder: "Dr. Full Name" },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone Number", required: true, validate: (v) => (String(v).replace(/\D/g, "").length < 10 ? "Enter a valid phone number." : "") },
  { name: "regNo", label: "Medical Registration Number", required: true },
  { name: "specialization", label: "Specialization", type: "select", options: SPECIALTIES, required: true },
  { name: "city", label: "City", required: true },
  { name: "hospital", label: "Hospital / Clinic" },
  { name: "qualification", label: "Qualification" },
  { name: "avatar", label: "Profile Image URL", type: "url", full: true, placeholder: "https://…" },
  { name: "status", label: "Account Status", type: "select", options: ["Active", "Inactive"], required: true },
];
const EMPTY = { name: "", email: "", phone: "", regNo: "", specialization: "", city: "", hospital: "", qualification: "", avatar: "", status: "Active" };

function Detail({ label, value }) {
  return (
    <div>
      <dt className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">{label}</dt>
      <dd className="mt-0.5 text-sm font-medium break-words text-foreground">{value || "—"}</dd>
    </div>
  );
}

function SimpleList({ rows, empty }) {
  if (!rows.length) return <p className="px-5 py-6 text-center text-sm text-muted-foreground">{empty}</p>;
  return (
    <ul>
      {rows.map((r) => (
        <li key={r.id} className="flex items-center justify-between gap-3 border-b border-border px-5 py-3 last:border-0">
          <span className="min-w-0">
            <span className="block truncate text-sm font-semibold text-foreground">{r.title}</span>
            <span className="block truncate text-xs text-muted-foreground">{r.sub}</span>
          </span>
          {r.status && <StatusBadge status={r.status} />}
        </li>
      ))}
    </ul>
  );
}

function DoctorProfile({ doctor, onBack, onEdit }) {
  const { registrations, attendance, watched, downloads, recordings, materials } = useApp();
  const look = useLookups();
  const regs = registrations.filter((r) => r.doctorId === doctor.id);
  const att = attendance.filter((a) => a.doctorId === doctor.id);
  const seen = watched.filter((w) => w.doctorId === doctor.id);
  const dl = downloads.filter((d) => d.doctorId === doctor.id);
  const attended = att.filter((a) => a.status === "Present");
  const minutes =
    attended.reduce((sum, a) => sum + (look.session[a.sessionId]?.duration || 0), 0) +
    seen.reduce((sum, w) => sum + (recordings.find((v) => v.id === w.recordingId)?.duration || 0), 0);

  const activity = [
    ...regs.map((r) => ({ id: r.id, date: r.date, text: `Registered for “${look.session[r.sessionId]?.title || "a session"}”` })),
    ...seen.map((w) => ({ id: w.id, date: w.date, text: `Watched “${recordings.find((v) => v.id === w.recordingId)?.title || "a recording"}”` })),
    ...dl.map((d) => ({ id: d.id, date: d.date, text: `Opened “${materials.find((m) => m.id === d.materialId)?.title || "a resource"}”` })),
  ].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div>
      <button type="button" onClick={onBack} className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
        <Icon name="chevronLeft" size={16} /> Back to all doctors
      </button>
      <Card>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar name={doctor.name} src={doctor.avatar} size="xl" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-extrabold tracking-tight text-navy">{doctor.name}</h1>
              <StatusBadge status={doctor.status} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{doctor.specialization} · {doctor.hospital || doctor.city}</p>
          </div>
          <Button variant="outline" icon="edit" onClick={onEdit}>Edit Doctor</Button>
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard icon="calendar" label="Registered Sessions" value={regs.length} />
        <StatCard icon="checkCircle" label="Sessions Attended" value={attended.length} tone="emerald" />
        <StatCard icon="playCircle" label="Recordings Watched" value={seen.length} tone="navy" />
        <StatCard icon="clock" label="Learning Time" value={fmtDuration(minutes)} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Personal Details">
          <dl className="grid gap-4 sm:grid-cols-2">
            <Detail label="Email" value={doctor.email} />
            <Detail label="Phone" value={doctor.phone} />
            <Detail label="City" value={doctor.city} />
            <Detail label="Registered on" value={fmtDate(doctor.registrationDate)} />
          </dl>
        </Card>
        <Card title="Professional Details">
          <dl className="grid gap-4 sm:grid-cols-2">
            <Detail label="Medical Registration No." value={doctor.regNo} />
            <Detail label="Specialization" value={doctor.specialization} />
            <Detail label="Qualification" value={doctor.qualification} />
            <Detail label="Hospital / Clinic" value={doctor.hospital} />
          </dl>
        </Card>
        <Card title="Registered Sessions" padded={false}>
          <SimpleList empty="No session registrations yet." rows={regs.map((r) => ({ id: r.id, title: look.session[r.sessionId]?.title, sub: `Registered ${fmtDate(r.date)}`, status: r.status }))} />
        </Card>
        <Card title="Attendance History" padded={false}>
          <SimpleList empty="No attendance has been recorded." rows={att.map((a) => ({ id: a.id, title: look.session[a.sessionId]?.title, sub: `${fmtDate(look.session[a.sessionId]?.date)} · ${a.source}`, status: a.status }))} />
        </Card>
        <Card title="Watched Recordings" padded={false}>
          <SimpleList empty="No recordings watched yet." rows={seen.map((w) => ({ id: w.id, title: recordings.find((v) => v.id === w.recordingId)?.title, sub: `Watched ${fmtDate(w.date)}` }))} />
        </Card>
        <Card title="Downloaded Learning Materials" padded={false}>
          <SimpleList empty="No learning materials opened yet." rows={dl.map((d) => ({ id: d.id, title: materials.find((m) => m.id === d.materialId)?.title, sub: `Opened ${fmtDate(d.date)}` }))} />
        </Card>
      </div>

      <Card title="Learning Activity" className="mt-6" padded={false}>
        <SimpleList empty="No learning activity yet." rows={activity.slice(0, 10).map((a) => ({ id: a.id, title: a.text, sub: fmtDate(a.date) }))} />
      </Card>
    </div>
  );
}

export default function Doctors() {
  const { doctors, attendance, params, save, patch, remove, confirm, toast, log } = useApp();
  const [profileId, setProfileId] = useState(params.doctorId || null);
  const [form, setForm] = useState(null);
  const [q, setQ] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [status, setStatus] = useState("All");

  const attendedCount = (id) => attendance.filter((a) => a.doctorId === id && a.status === "Present").length;
  const rows = doctors.filter(
    (d) => matches(q, d.name, d.email, d.city, d.regNo, d.phone) && (specialty === "All" || d.specialization === specialty) && (status === "All" || d.status === status),
  );
  const profile = doctors.find((d) => d.id === profileId);

  const exportCSV = () => {
    downloadCSV(`medielixir-doctors-${today()}.csv`, [
      { label: "Doctor Name", value: (d) => d.name },
      { label: "Email", value: (d) => d.email },
      { label: "Phone Number", value: (d) => d.phone },
      { label: "Medical Registration Number", value: (d) => d.regNo },
      { label: "Specialization", value: (d) => d.specialization },
      { label: "City", value: (d) => d.city },
      { label: "Registration Date", value: (d) => d.registrationDate },
      { label: "Total Sessions Attended", value: (d) => attendedCount(d.id) },
      { label: "Account Status", value: (d) => d.status },
    ], rows);
    toast(`Exported ${rows.length} doctors.`, "info");
  };

  const formModal = form && (
    <FormModal
      title={form.id ? "Edit Doctor" : "Add Doctor"}
      fields={[...FIELDS.slice(0, 1), { ...FIELDS[1], validate: (v) => (doctors.some((d) => d.id !== form.id && d.email.toLowerCase() === String(v).toLowerCase()) ? "Another doctor already uses this email." : "") }, ...FIELDS.slice(2)]}
      initial={form}
      submitLabel={form.id ? "Save changes" : "Add Doctor"}
      onClose={() => setForm(null)}
      onSubmit={(v) => {
        save("doctors", v.id ? v : { ...v, registrationDate: today() }, "d");
        log(`${v.id ? "Updated" : "Added"} doctor ${v.name}`);
        toast(v.id ? "Doctor details updated." : "Doctor added.");
        setForm(null);
      }}
    />
  );

  if (profile)
    return (
      <>
        <DoctorProfile doctor={profile} onBack={() => setProfileId(null)} onEdit={() => setForm(profile)} />
        {formModal}
      </>
    );

  const columns = [
    {
      key: "name", label: "Doctor Name", sort: (d) => d.name,
      render: (d) => (
        <button type="button" onClick={() => setProfileId(d.id)} className="flex items-center gap-3 text-left">
          <Avatar name={d.name} src={d.avatar} size="sm" />
          <span className="font-semibold whitespace-nowrap text-foreground hover:text-primary">{d.name}</span>
        </button>
      ),
    },
    { key: "email", label: "Email", sort: (d) => d.email },
    { key: "phone", label: "Phone Number", render: (d) => <span className="whitespace-nowrap">{d.phone}</span> },
    { key: "regNo", label: "Registration No.", render: (d) => <span className="whitespace-nowrap">{d.regNo}</span> },
    { key: "specialization", label: "Specialization", sort: (d) => d.specialization, render: (d) => <span className="whitespace-nowrap">{d.specialization}</span> },
    { key: "city", label: "City", sort: (d) => d.city },
    { key: "registrationDate", label: "Registered", sort: (d) => d.registrationDate, render: (d) => <span className="whitespace-nowrap">{fmtDate(d.registrationDate)}</span> },
    { key: "attended", label: "Sessions Attended", sort: (d) => attendedCount(d.id), render: (d) => attendedCount(d.id) },
    { key: "status", label: "Status", sort: (d) => d.status, render: (d) => <StatusBadge status={d.status} /> },
    {
      key: "actions", label: "Actions",
      render: (d) => (
        <div className="flex items-center">
          <IconButton icon="eye" label={`View profile of ${d.name}`} tone="primary" onClick={() => setProfileId(d.id)} />
          <IconButton icon="edit" label={`Edit ${d.name}`} onClick={() => setForm(d)} />
          <IconButton
            icon={d.status === "Active" ? "lock" : "checkCircle"}
            tone={d.status === "Active" ? "default" : "success"}
            label={d.status === "Active" ? `Deactivate ${d.name}` : `Activate ${d.name}`}
            onClick={() => {
              const next = d.status === "Active" ? "Inactive" : "Active";
              patch("doctors", d.id, { status: next });
              log(`${next === "Active" ? "Activated" : "Deactivated"} the account of ${d.name}`);
              toast(`${d.name} is now ${next.toLowerCase()}.`);
            }}
          />
          <IconButton
            icon="trash" tone="danger" label={`Delete ${d.name}`}
            onClick={() =>
              confirm({
                title: "Delete this doctor?", danger: true, confirmLabel: "Delete doctor",
                message: `${d.name} and all their registrations, attendance and learning history will be removed.`,
                onConfirm: () => {
                  remove("doctors", d.id);
                  log(`Deleted doctor ${d.name}`);
                  toast("Doctor deleted.");
                },
              })
            }
          />
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Doctor Management" subtitle="Manage doctor accounts, profiles and account access.">
        <Button variant="outline" icon="download" onClick={exportCSV}>Export Doctor List</Button>
        <Button icon="plus" onClick={() => setForm(EMPTY)}>Add Doctor</Button>
      </PageHeader>
      <Card padded={false}>
        <div className="grid gap-3 border-b border-border p-4 sm:grid-cols-3">
          <SearchInput value={q} onChange={setQ} placeholder="Search by name, email, city or reg. no." />
          <Select label="Filter by specialization" value={specialty} onChange={setSpecialty} options={[{ value: "All", label: "All specializations" }, ...SPECIALTIES]} />
          <Select label="Filter by account status" value={status} onChange={setStatus} options={[{ value: "All", label: "All account statuses" }, "Active", "Inactive"]} />
        </div>
        <DataTable key={`${q}${specialty}${status}`} columns={columns} rows={rows} minWidth="min-w-[1280px]" empty={{ icon: "users", title: "No doctors found", text: "Try a different search or filter.", action: null }} />
      </Card>
      {formModal}
    </div>
  );
}
