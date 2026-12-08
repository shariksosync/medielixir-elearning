import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { AUDIENCES, NOTIFICATION_TYPES, SPECIALTIES, fmtDate, matches, today } from "../../utils/helpers.js";
import DataTable from "../common/DataTable.jsx";
import { Button, Card, IconButton, PageHeader, SearchInput, Select, StatusBadge } from "../common/ui.jsx";
import FormModal from "../modals/FormModal.jsx";

const EMPTY = { title: "", message: "", type: "General Announcement", audience: "All Doctors", specialty: "", doctorIds: [], date: today(), status: "Sent", readBy: [] };
export const audienceLabel = (n) =>
  n.audience === "Specific Specialization" ? `${n.specialty} doctors` : n.audience === "Selected Doctors" ? `${n.doctorIds.length} selected doctor${n.doctorIds.length === 1 ? "" : "s"}` : n.audience;

export default function Notifications() {
  const { notifications, doctors, save, patch, remove, confirm, toast, log } = useApp();
  const [form, setForm] = useState(null);
  const [q, setQ] = useState("");
  const [type, setType] = useState("All");

  const fields = [
    { name: "title", label: "Notification Title", required: true, full: true },
    { name: "message", label: "Message", type: "textarea", required: true },
    { name: "type", label: "Notification Type", type: "select", options: NOTIFICATION_TYPES, required: true },
    { name: "audience", label: "Target Audience", type: "select", options: AUDIENCES, required: true },
    { name: "specialty", label: "Specialization", type: "select", options: SPECIALTIES, required: true, showIf: (v) => v.audience === "Specific Specialization" },
    { name: "doctorIds", label: "Select Doctors", type: "multiselect", required: true, options: doctors.map((d) => ({ value: d.id, label: `${d.name} — ${d.specialization}` })), showIf: (v) => v.audience === "Selected Doctors" },
    { name: "date", label: "Notification Date", type: "date", required: true },
    { name: "status", label: "Status", type: "select", options: [{ value: "Sent", label: "Send now" }, { value: "Draft", label: "Save as draft" }], required: true },
  ];
  const rows = notifications.filter((n) => matches(q, n.title, n.message) && (type === "All" || n.type === type)).sort((a, b) => b.date.localeCompare(a.date));

  const columns = [
    { key: "title", label: "Notification", sort: (n) => n.title, render: (n) => (<div className="max-w-80"><p className="truncate font-semibold text-foreground">{n.title}</p><p className="truncate text-xs text-muted-foreground">{n.message}</p></div>) },
    { key: "type", label: "Type", sort: (n) => n.type, render: (n) => <span className="whitespace-nowrap">{n.type}</span> },
    { key: "audience", label: "Target Audience", render: (n) => <span className="whitespace-nowrap">{audienceLabel(n)}</span> },
    { key: "date", label: "Date", sort: (n) => n.date, render: (n) => <span className="whitespace-nowrap">{fmtDate(n.date)}</span> },
    { key: "status", label: "Status", sort: (n) => n.status, render: (n) => <StatusBadge status={n.status} /> },
    {
      key: "actions", label: "Actions",
      render: (n) => (
        <div className="flex items-center">
          {n.status === "Draft" && (
            <IconButton icon="send" tone="primary" label={`Send ${n.title}`} onClick={() => { patch("notifications", n.id, { status: "Sent", date: today() }); log(`Sent the notification “${n.title}”`); toast("Notification sent to the Doctor Portal (simulated)."); }} />
          )}
          <IconButton icon="edit" label={`Edit ${n.title}`} onClick={() => setForm(n)} />
          <IconButton icon="trash" tone="danger" label={`Delete ${n.title}`} onClick={() => confirm({ title: "Delete this notification?", danger: true, confirmLabel: "Delete", message: `“${n.title}” will also disappear from the Doctor Portal.`, onConfirm: () => { remove("notifications", n.id); toast("Notification deleted."); } })} />
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Notifications" subtitle="Announcements and reminders shown inside the Doctor Portal. Sending is simulated — no emails or messages leave this demo.">
        <Button icon="plus" onClick={() => setForm(EMPTY)}>Create Notification</Button>
      </PageHeader>
      <Card padded={false}>
        <div className="grid gap-3 border-b border-border p-4 sm:grid-cols-2 lg:max-w-2xl">
          <SearchInput value={q} onChange={setQ} placeholder="Search notifications" />
          <Select label="Filter by type" value={type} onChange={setType} options={[{ value: "All", label: "All types" }, ...NOTIFICATION_TYPES]} />
        </div>
        <DataTable key={`${q}${type}`} columns={columns} rows={rows} minWidth="min-w-[940px]" empty={{ icon: "bell", title: "No notifications found", text: "Create a notification to reach doctors." }} />
      </Card>
      {form && (
        <FormModal
          title={form.id ? "Edit Notification" : "Create Notification"} fields={fields} initial={form}
          submitLabel={form.id ? "Save changes" : "Save Notification"} onClose={() => setForm(null)}
          onSubmit={(v) => {
            save("notifications", v, "n");
            if (v.status === "Sent") log(`Sent the notification “${v.title}”`);
            toast(v.status === "Sent" ? "Notification sent to the Doctor Portal (simulated)." : "Notification saved as a draft.");
            setForm(null);
          }}
        />
      )}
    </div>
  );
}
