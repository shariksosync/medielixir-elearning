import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { SESSION_STATUSES, SPECIALTIES, copyText, dayOffset, fmtDate, fmtDuration, fmtTime, matches, minutesBetween } from "../../utils/helpers.js";
import { holdsSeat } from "../../utils/rules.js";
import DataTable from "../common/DataTable.jsx";
import Icon from "../common/Icon.jsx";
import { Button, Card, IconButton, PageHeader, SearchInput, Select, StatusBadge, Thumb } from "../common/ui.jsx";
import FormModal from "../modals/FormModal.jsx";

export const emptySession = (settings, date) => ({
  title: "", specialty: "", description: "", educatorId: "", speaker: "", speakerDesignation: "", speakerImage: "",
  date: date || dayOffset(7), startTime: "18:00", endTime: "19:00", duration: Number(settings.defaultDuration) || 60,
  maxParticipants: Number(settings.defaultMaxParticipants) || 100, thumbnail: "", meetUrl: "",
  registrationDeadline: "", status: "Draft", featured: false,
});

export function SessionFormModal({ session, onClose }) {
  const { educators, save, log, toast } = useApp();
  const fields = [
    { name: "title", label: "Session Title", required: true, full: true, placeholder: "e.g. Hypertension: 2026 Guideline Update" },
    { name: "specialty", label: "Medical Specialty", type: "select", options: SPECIALTIES, required: true },
    { name: "educatorId", label: "Pick an Educator (optional)", type: "select", options: educators.map((e) => ({ value: e.id, label: e.name })), placeholder: "Enter speaker manually", hint: "Fills in the speaker details below." },
    { name: "description", label: "Session Description", type: "textarea", required: true },
    { name: "speaker", label: "Speaker / Doctor Name", required: true },
    { name: "speakerDesignation", label: "Speaker Designation" },
    { name: "speakerImage", label: "Speaker Profile Image URL", type: "url", full: true, placeholder: "https://…" },
    { name: "date", label: "Session Date", type: "date", required: true },
    { name: "registrationDeadline", label: "Registration Deadline", type: "date", validate: (v, all) => (v && all.date && v > all.date ? "The deadline cannot be after the session date." : "") },
    { name: "startTime", label: "Start Time", type: "time", required: true },
    { name: "endTime", label: "End Time", type: "time", required: true, validate: (v, all) => (minutesBetween(all.startTime, v) <= 0 ? "End time must be after the start time." : "") },
    { name: "duration", label: "Session Duration (minutes)", type: "number", min: 1, required: true, hint: "Calculated from the start and end time." },
    { name: "maxParticipants", label: "Maximum Participants", type: "number", min: 1, required: true },
    { name: "thumbnail", label: "Session Thumbnail URL", type: "url", full: true, placeholder: "https://…" },
    { name: "meetUrl", label: "Google Meet URL", type: "url", full: true, placeholder: "https://meet.google.com/…", hint: "Paste a link, or generate a demo link from the Google Meet page." },
    { name: "status", label: "Session Status", type: "select", options: SESSION_STATUSES, required: true },
    { name: "featured", label: "Featured Session", type: "toggle" },
  ];
  const derive = (next, changed) => {
    if (changed === "startTime" || changed === "endTime") {
      const mins = minutesBetween(next.startTime, next.endTime);
      if (mins > 0) next.duration = mins;
    }
    if (changed === "educatorId" && next.educatorId) {
      const e = educators.find((x) => x.id === next.educatorId);
      if (e) Object.assign(next, { speaker: e.name, speakerDesignation: e.designation, speakerImage: e.image });
    }
    return next;
  };
  return (
    <FormModal
      title={session.id ? "Edit Session" : "Add New Session"}
      size="lg"
      fields={fields}
      initial={session}
      derive={derive}
      submitLabel={session.id ? "Save changes" : "Create Session"}
      onClose={onClose}
      onSubmit={(v) => {
        save("sessions", { ...v, duration: Number(v.duration), maxParticipants: Number(v.maxParticipants) }, "s");
        log(`${v.id ? "Updated" : "Created"} the session “${v.title}”`);
        toast(v.id ? "Session updated." : "Session created.");
        onClose();
      }}
    />
  );
}

export default function Sessions() {
  const { sessions, registrations, settings, params, patch, remove, confirm, toast, log, navigate } = useApp();
  const [form, setForm] = useState(params.create ? emptySession(settings) : null);
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [specialty, setSpecialty] = useState("All");
  const [sort, setSort] = useState("date-desc");

  const rows = sessions
    .filter((s) => matches(q, s.title, s.speaker, s.specialty) && (status === "All" || s.status === status) && (specialty === "All" || s.specialty === specialty))
    .sort((a, b) => {
      if (sort === "title") return a.title.localeCompare(b.title);
      const r = (a.date + a.startTime).localeCompare(b.date + b.startTime);
      return sort === "date-asc" ? r : -r;
    });

  const copy = async (s) => {
    if (!s.meetUrl) return toast("This session has no meeting link yet.", "error");
    toast((await copyText(s.meetUrl)) ? "Meeting link copied." : "Could not copy the link.", "info");
  };
  const togglePublish = (s) => {
    const next = s.status === "Draft" ? "Published" : "Draft";
    patch("sessions", s.id, { status: next });
    log(`${next === "Published" ? "Published" : "Unpublished"} the session “${s.title}”`);
    toast(next === "Published" ? "Session published. Doctors can now see it." : "Session unpublished and hidden from doctors.");
  };

  const columns = [
    {
      key: "title", label: "Session", sort: (s) => s.title,
      render: (s) => (
        <div className="flex items-center gap-3">
          <Thumb src={s.thumbnail} alt="" className="h-12 w-16 shrink-0 rounded-lg" />
          <div className="min-w-0">
            <p className="flex max-w-64 items-center gap-1.5 font-semibold text-foreground">
              <span className="truncate">{s.title}</span>
              {s.featured && <Icon name="star" size={14} className="text-warning" />}
            </p>
            <p className="text-xs text-muted-foreground">{s.specialty}</p>
          </div>
        </div>
      ),
    },
    { key: "speaker", label: "Speaker", sort: (s) => s.speaker, render: (s) => <span className="whitespace-nowrap">{s.speaker}</span> },
    {
      key: "date", label: "Date & Time", sort: (s) => s.date + s.startTime,
      render: (s) => (
        <div className="whitespace-nowrap">
          <p className="font-medium text-foreground">{fmtDate(s.date)}</p>
          <p className="text-xs text-muted-foreground">{fmtTime(s.startTime)} · {fmtDuration(s.duration)}</p>
        </div>
      ),
    },
    {
      key: "seats", label: "Seats", sort: (s) => registrations.filter((r) => r.sessionId === s.id && holdsSeat(r)).length,
      render: (s) => `${registrations.filter((r) => r.sessionId === s.id && holdsSeat(r)).length} / ${s.maxParticipants}`,
    },
    { key: "status", label: "Status", sort: (s) => s.status, render: (s) => <StatusBadge status={s.status} /> },
    {
      key: "actions", label: "Actions",
      render: (s) => (
        <div className="flex items-center">
          <IconButton icon="edit" label={`Edit ${s.title}`} tone="primary" onClick={() => setForm(s)} />
          <IconButton icon={s.status === "Draft" ? "eye" : "eyeOff"} label={s.status === "Draft" ? `Publish ${s.title}` : `Unpublish ${s.title}`} onClick={() => togglePublish(s)} />
          <IconButton icon="users" label={`View registrations for ${s.title}`} onClick={() => navigate("registrations", { sessionId: s.id })} />
          <IconButton icon="clipboard" label={`View attendance for ${s.title}`} onClick={() => navigate("attendance", { sessionId: s.id })} />
          <IconButton icon="link" label={`Copy meeting link for ${s.title}`} onClick={() => copy(s)} />
          <IconButton
            icon="trash" tone="danger" label={`Delete ${s.title}`}
            onClick={() =>
              confirm({
                title: "Delete this session?", danger: true, confirmLabel: "Delete session",
                message: `“${s.title}” and its registrations and attendance records will be removed.`,
                onConfirm: () => {
                  remove("sessions", s.id);
                  log(`Deleted the session “${s.title}”`);
                  toast("Session deleted.");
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
      <PageHeader title="Live Sessions" subtitle="Create, schedule and publish live medical education sessions.">
        <Button variant="outline" icon="video" onClick={() => navigate("meet")}>Google Meet</Button>
        <Button icon="plus" onClick={() => setForm(emptySession(settings))}>Add New Session</Button>
      </PageHeader>
      <Card padded={false}>
        <div className="grid gap-3 border-b border-border p-4 sm:grid-cols-2 lg:grid-cols-4">
          <SearchInput value={q} onChange={setQ} placeholder="Search sessions or speakers" />
          <Select label="Filter by status" value={status} onChange={setStatus} options={[{ value: "All", label: "All statuses" }, ...SESSION_STATUSES]} />
          <Select label="Filter by specialty" value={specialty} onChange={setSpecialty} options={[{ value: "All", label: "All specialties" }, ...SPECIALTIES]} />
          <Select label="Sort sessions" value={sort} onChange={setSort} options={[{ value: "date-desc", label: "Date: newest first" }, { value: "date-asc", label: "Date: oldest first" }, { value: "title", label: "Title: A to Z" }]} />
        </div>
        <DataTable key={`${q}${status}${specialty}${sort}`} columns={columns} rows={rows} pageSize={6} minWidth="min-w-[980px]" empty={{ icon: "video", title: "No sessions match", text: "Try a different search or filter, or add a new session." }} />
      </Card>
      {form && <SessionFormModal session={form} onClose={() => setForm(null)} />}
    </div>
  );
}
