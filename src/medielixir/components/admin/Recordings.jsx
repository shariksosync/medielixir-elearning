import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { ACCESS_LEVELS, SPECIALTIES, fmtDate, fmtDuration, matches, today } from "../../utils/helpers.js";
import DataTable from "../common/DataTable.jsx";
import Icon from "../common/Icon.jsx";
import { Button, Card, IconButton, Modal, PageHeader, SearchInput, Select, StatusBadge, Thumb } from "../common/ui.jsx";
import FormModal from "../modals/FormModal.jsx";

const EMPTY = { title: "", description: "", specialty: "", speaker: "", sessionDate: today(), thumbnail: "", videoUrl: "", duration: 45, sessionId: "", access: "All Doctors", status: "Draft", featured: false, views: 0 };

export function VideoModal({ recording, onClose, children }) {
  const [videoErr, setVideoErr] = useState(false);
  return (
    <Modal title={recording.title} size="lg" onClose={onClose}>
      {videoErr ? (
        <div className="flex aspect-video w-full flex-col items-center justify-center rounded-xl bg-navy px-6 text-center text-navy-foreground">
          <Icon name="playCircle" size={40} className="text-emerald" />
          <p className="mt-3 text-base font-bold">Video preview unavailable</p>
          <p className="mt-1 max-w-md text-sm text-navy-foreground/75">
            The sample stream could not be reached from this browser. You can open the configured video URL in a new tab.
          </p>
          {recording.videoUrl && (
            <Button variant="outline" size="sm" icon="external" className="mt-4" onClick={() => window.open(recording.videoUrl, "_blank", "noopener")}>
              Open video link
            </Button>
          )}
        </div>
      ) : (
        <video
          key={recording.videoUrl}
          src={recording.videoUrl}
          poster={recording.thumbnail || undefined}
          controls
          preload="metadata"
          onError={() => setVideoErr(true)}
          className="aspect-video w-full rounded-xl bg-navy"
        >
          Your browser cannot play this video.
        </video>
      )}
      <p className="mt-2 text-xs text-muted-foreground">Sample video for demonstration. Medielixir does not host video files in this demo.</p>
      <p className="mt-3 text-sm font-semibold text-navy">{recording.speaker} · {recording.specialty} · {fmtDuration(recording.duration)}</p>
      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{recording.description}</p>
      {children}
    </Modal>
  );
}

export default function Recordings() {
  const { recordings, sessions, watched, save, patch, remove, confirm, toast, log } = useApp();
  const [form, setForm] = useState(null);
  const [preview, setPreview] = useState(null);
  const [q, setQ] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [status, setStatus] = useState("All");

  const fields = [
    { name: "title", label: "Video Title", required: true, full: true },
    { name: "description", label: "Description", type: "textarea", required: true },
    { name: "specialty", label: "Medical Specialty", type: "select", options: SPECIALTIES, required: true },
    { name: "speaker", label: "Speaker Name", required: true },
    { name: "sessionDate", label: "Session Date", type: "date", required: true },
    { name: "duration", label: "Video Duration (minutes)", type: "number", min: 1, required: true },
    { name: "thumbnail", label: "Thumbnail URL", type: "url", full: true, placeholder: "https://…" },
    { name: "videoUrl", label: "Video URL", type: "url", required: true, full: true, placeholder: "https://…/lecture.mp4", hint: "Link to a video file your browser can play (for example an .mp4)." },
    { name: "sessionId", label: "Related Session", type: "select", options: sessions.map((s) => ({ value: s.id, label: s.title })), placeholder: "None" },
    { name: "access", label: "Access Permission", type: "select", options: ACCESS_LEVELS, required: true, hint: "Restricted recordings need a related session." },
    { name: "status", label: "Access Status", type: "select", options: ["Published", "Draft"], required: true },
    { name: "featured", label: "Featured Recording", type: "toggle" },
  ];

  const rows = recordings.filter((v) => matches(q, v.title, v.speaker) && (specialty === "All" || v.specialty === specialty) && (status === "All" || v.status === status));
  const columns = [
    {
      key: "title", label: "Recording", sort: (v) => v.title,
      render: (v) => (
        <div className="flex items-center gap-3">
          <Thumb src={v.thumbnail} alt="" icon="play" className="h-12 w-20 shrink-0 rounded-lg" />
          <div className="min-w-0">
            <p className="flex max-w-64 items-center gap-1.5 font-semibold text-foreground"><span className="truncate">{v.title}</span>{v.featured && <Icon name="star" size={14} className="text-warning" />}</p>
            <p className="text-xs text-muted-foreground">{v.speaker}</p>
          </div>
        </div>
      ),
    },
    { key: "specialty", label: "Specialty", sort: (v) => v.specialty, render: (v) => <span className="whitespace-nowrap">{v.specialty}</span> },
    { key: "sessionDate", label: "Session Date", sort: (v) => v.sessionDate, render: (v) => <span className="whitespace-nowrap">{fmtDate(v.sessionDate)}</span> },
    { key: "duration", label: "Duration", sort: (v) => v.duration, render: (v) => <span className="whitespace-nowrap">{fmtDuration(v.duration)}</span> },
    { key: "views", label: "Views", sort: (v) => v.views + watched.filter((w) => w.recordingId === v.id).length, render: (v) => v.views + watched.filter((w) => w.recordingId === v.id).length },
    { key: "access", label: "Access", render: (v) => <span className="whitespace-nowrap">{v.access}</span> },
    { key: "status", label: "Status", sort: (v) => v.status, render: (v) => <StatusBadge status={v.status} /> },
    {
      key: "actions", label: "Actions",
      render: (v) => (
        <div className="flex items-center">
          <IconButton icon="playCircle" tone="primary" label={`Preview ${v.title}`} onClick={() => setPreview(v)} />
          <IconButton icon="edit" label={`Edit ${v.title}`} onClick={() => setForm(v)} />
          <IconButton
            icon={v.status === "Published" ? "eyeOff" : "eye"} label={v.status === "Published" ? `Unpublish ${v.title}` : `Publish ${v.title}`}
            onClick={() => {
              const next = v.status === "Published" ? "Draft" : "Published";
              patch("recordings", v.id, { status: next });
              log(`${next === "Published" ? "Published" : "Unpublished"} the recording “${v.title}”`);
              toast(next === "Published" ? "Recording published to the doctor library." : "Recording unpublished.");
            }}
          />
          <IconButton icon="star" tone={v.featured ? "primary" : "default"} label={v.featured ? `Remove ${v.title} from featured` : `Feature ${v.title}`} onClick={() => patch("recordings", v.id, { featured: !v.featured })} />
          <IconButton
            icon="trash" tone="danger" label={`Delete ${v.title}`}
            onClick={() => confirm({ title: "Delete this recording?", danger: true, confirmLabel: "Delete recording", message: `“${v.title}” will be removed from the library.`, onConfirm: () => { remove("recordings", v.id); log(`Deleted the recording “${v.title}”`); toast("Recording deleted."); } })}
          />
        </div>
      ),
    },
  ];

  return (
    <div>
      <PageHeader title="Recorded Sessions" subtitle="Manage the recorded video library available to doctors.">
        <Button icon="plus" onClick={() => setForm(EMPTY)}>Add New Recording</Button>
      </PageHeader>
      <Card padded={false}>
        <div className="grid gap-3 border-b border-border p-4 sm:grid-cols-3">
          <SearchInput value={q} onChange={setQ} placeholder="Search recordings or speakers" />
          <Select label="Filter by specialty" value={specialty} onChange={setSpecialty} options={[{ value: "All", label: "All specialties" }, ...SPECIALTIES]} />
          <Select label="Filter by status" value={status} onChange={setStatus} options={[{ value: "All", label: "All statuses" }, "Published", "Draft"]} />
        </div>
        <DataTable key={`${q}${specialty}${status}`} columns={columns} rows={rows} pageSize={6} minWidth="min-w-[1080px]" empty={{ icon: "playCircle", title: "No recordings found", text: "Add a recording or change the filters." }} />
      </Card>
      {form && (
        <FormModal
          title={form.id ? "Edit Recording" : "Add New Recording"} size="lg" fields={fields} initial={form}
          submitLabel={form.id ? "Save changes" : "Add Recording"} onClose={() => setForm(null)}
          onSubmit={(v) => {
            save("recordings", { ...v, duration: Number(v.duration) }, "v");
            log(`${v.id ? "Updated" : "Added"} the recording “${v.title}”`);
            toast(v.id ? "Recording updated." : "Recording added.");
            setForm(null);
          }}
        />
      )}
      {preview && <VideoModal recording={preview} onClose={() => setPreview(null)} />}
    </div>
  );
}
