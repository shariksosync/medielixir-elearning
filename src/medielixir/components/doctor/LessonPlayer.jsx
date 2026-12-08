import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { fmtDate, fmtDuration } from "../../utils/helpers.js";
import { hasSessionAccess } from "../../utils/rules.js";
import { useLookups } from "../../utils/useLookups.js";
import Icon from "../common/Icon.jsx";
import { Avatar, Badge, Button, Card, Thumb } from "../common/ui.jsx";
import { materialUrl } from "../admin/Materials.jsx";

export default function LessonPlayer({ recording, onBack, onSelectRecording }) {
  const {
    currentDoctor,
    recordings,
    materials,
    registrations,
    educators,
    watched,
    studyNotes,
    markWatched,
    markDownloaded,
    saveStudyNote,
    toast,
  } = useApp();
  const look = useLookups();

  const [tab, setTab] = useState("resources");
  const [videoErr, setVideoErr] = useState(false);
  const noteKey = currentDoctor ? `${currentDoctor.id}:${recording.id}` : "";
  const [noteDraft, setNoteDraft] = useState(() => studyNotes[noteKey] || "");

  if (!currentDoctor) return null;

  const isWatched = watched.some(
    (w) => w.doctorId === currentDoctor.id && w.recordingId === recording.id,
  );
  const faculty = educators.find((e) => e.name === recording.speaker);

  const relatedMaterials = materials.filter((m) => {
    if (m.status !== "Published") return false;
    const matchSession = recording.sessionId && m.sessionId === recording.sessionId;
    const matchSpec = look.session[m.sessionId]?.specialty === recording.specialty;
    if (!matchSession && !matchSpec) return false;
    return hasSessionAccess(m, registrations, currentDoctor.id);
  });

  const upNext = recordings
    .filter(
      (v) =>
        v.status === "Published" &&
        v.id !== recording.id &&
        hasSessionAccess(v, registrations, currentDoctor.id),
    )
    .sort((a, b) => {
      const aMatch = a.specialty === recording.specialty ? 1 : 0;
      const bMatch = b.specialty === recording.specialty ? 1 : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return b.sessionDate.localeCompare(a.sessionDate);
    });

  const handleSaveNotes = (e) => {
    e.preventDefault();
    saveStudyNote(currentDoctor.id, recording.id, noteDraft);
    toast("Study notes saved for this session.");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
        >
          <Icon name="chevronLeft" size={16} /> Back to Recorded Library
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="primary" dot={false}>
            {recording.specialty}
          </Badge>
          {isWatched && <Badge tone="success">Completed</Badge>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* Main Video Theatre */}
        <div className="min-w-0 space-y-5">
          <div className="overflow-hidden rounded-2xl border border-border bg-navy shadow-card">
            {videoErr ? (
              <div className="flex aspect-video w-full flex-col items-center justify-center px-6 text-center text-navy-foreground">
                <Icon name="playCircle" size={44} className="text-emerald" />
                <p className="mt-3 text-base font-bold">Video stream unavailable</p>
                <p className="mt-1 max-w-md text-sm text-navy-foreground/75">
                  The sample lecture video could not be loaded in this browser. You can open the URL
                  directly below.
                </p>
                {recording.videoUrl && (
                  <Button
                    variant="outline"
                    size="sm"
                    icon="external"
                    className="mt-4"
                    onClick={() => window.open(recording.videoUrl, "_blank", "noopener")}
                  >
                    Open video URL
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
                className="aspect-video w-full bg-navy"
              >
                Your browser cannot play this video.
              </video>
            )}
          </div>

          <Card>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <h1 className="text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
                  {recording.title}
                </h1>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  Recorded {fmtDate(recording.sessionDate)} · {fmtDuration(recording.duration)} ·
                  Demo lecture playback
                </p>
              </div>
              <Badge tone="success">Watched ✓</Badge>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-foreground">{recording.description}</p>

            <div className="mt-5 flex items-start gap-3.5 rounded-2xl border border-border bg-muted/40 p-4">
              <Avatar name={recording.speaker} src={faculty?.image} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold tracking-wide text-primary uppercase">
                  Course Faculty
                </p>
                <p className="mt-0.5 text-base font-bold text-navy">{recording.speaker}</p>
                {faculty ? (
                  <>
                    <p className="text-xs font-medium text-muted-foreground">
                      {faculty.designation} · {faculty.qualification} · {faculty.experience}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {faculty.bio}
                    </p>
                  </>
                ) : (
                  <p className="text-xs text-muted-foreground">{recording.specialty} Specialist</p>
                )}
              </div>
            </div>
          </Card>
        </div>

        {/* Companion Classroom Sidebar */}
        <Card padded={false} className="h-fit">
          <div className="grid grid-cols-3 border-b border-border p-1.5" role="tablist">
            {[
              { id: "resources", label: `Guides (${relatedMaterials.length})` },
              { id: "notes", label: "Study Notes" },
              { id: "queue", label: `Up Next (${upNext.length})` },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                onClick={() => setTab(item.id)}
                className={`rounded-lg px-2 py-2 text-xs font-bold transition-colors ${
                  tab === item.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {tab === "resources" && (
            <div className="p-4">
              {relatedMaterials.length ? (
                <ul className="space-y-3">
                  {relatedMaterials.map((m) => (
                    <li key={m.id} className="rounded-xl border border-border p-3">
                      <div className="flex items-start gap-3">
                        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-extrabold text-primary">
                          {m.fileType}
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-bold text-navy">{m.title}</p>
                          <p className="mt-0.5 text-xs text-muted-foreground">{m.category}</p>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        icon="download"
                        className="mt-3 w-full"
                        onClick={() => {
                          markDownloaded(currentDoctor.id, m.id);
                          window.open(materialUrl(m), "_blank", "noopener");
                          toast(`Opened “${m.title}”.`, "info");
                        }}
                      >
                        Open Resource
                      </Button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  No downloadable materials linked to this lecture.
                </p>
              )}
            </div>
          )}

          {tab === "notes" && (
            <form onSubmit={handleSaveNotes} className="space-y-3 p-4">
              <label htmlFor="lesson-notes" className="block text-xs font-bold text-navy uppercase">
                Personal Clinical Notes
              </label>
              <textarea
                id="lesson-notes"
                rows={8}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                placeholder="Write key takeaways, dosing protocols, or clinical pearls from this lecture…"
                className="w-full rounded-xl border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/15"
              />
              <p className="text-[11px] text-muted-foreground">
                Notes are saved in session state for this demo visit.
              </p>
              <Button type="submit" size="sm" icon="check" className="w-full">
                Save Notes
              </Button>
            </form>
          )}

          {tab === "queue" && (
            <ul className="max-h-[520px] divide-y divide-border overflow-y-auto">
              {upNext.map((v) => {
                const seen = watched.some(
                  (w) => w.doctorId === currentDoctor.id && w.recordingId === v.id,
                );
                return (
                  <li key={v.id}>
                    <button
                      type="button"
                      onClick={() => {
                        markWatched(currentDoctor.id, v.id);
                        onSelectRecording(v);
                      }}
                      className="flex w-full items-start gap-3 p-3.5 text-left hover:bg-muted/60"
                    >
                      <Thumb
                        src={v.thumbnail}
                        alt=""
                        icon="play"
                        className="h-14 w-22 shrink-0 rounded-lg"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] font-bold text-primary">{v.specialty}</span>
                          {seen && <Icon name="checkCircle" size={12} className="text-success" />}
                        </div>
                        <p className="mt-0.5 line-clamp-2 text-xs font-bold text-navy">{v.title}</p>
                        <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
                          {v.speaker} · {fmtDuration(v.duration)}
                        </p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>
    </div>
  );
}
