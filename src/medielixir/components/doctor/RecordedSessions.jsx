import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { SPECIALTIES, fmtDate, fmtDuration, matches } from "../../utils/helpers.js";
import { hasSessionAccess } from "../../utils/rules.js";
import { useLookups } from "../../utils/useLookups.js";
import Icon from "../common/Icon.jsx";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  SearchInput,
  Select,
  Thumb,
} from "../common/ui.jsx";
import LessonPlayer from "./LessonPlayer.jsx";
import SessionDetailModal from "./SessionDetailModal.jsx";

export default function RecordedSessions() {
  const {
    currentDoctor,
    recordings,
    watched,
    registrations,
    materials,
    params,
    markWatched,
    toast,
  } = useApp();
  const look = useLookups();

  const [q, setQ] = useState("");
  const [specialty, setSpecialty] = useState(params.specialty || "All");
  const [sort, setSort] = useState("newest");
  const [featuredOnly, setFeaturedOnly] = useState(false);
  const [activeLesson, setActiveLesson] = useState(() =>
    params.watchId ? recordings.find((v) => v.id === params.watchId) || null : null,
  );
  const [detailSession, setDetailSession] = useState(null);

  if (!currentDoctor) return null;

  if (activeLesson) {
    return (
      <LessonPlayer
        key={activeLesson.id}
        recording={activeLesson}
        onBack={() => setActiveLesson(null)}
        onSelectRecording={(nextRec) => setActiveLesson(nextRec)}
      />
    );
  }

  const viewCount = (v) => v.views + watched.filter((w) => w.recordingId === v.id).length;
  const published = recordings.filter((v) => v.status === "Published");
  const featured = published.filter((v) => v.featured);

  const rows = published
    .filter(
      (v) =>
        matches(q, v.title, v.description, v.speaker, v.specialty) &&
        (specialty === "All" || v.specialty === specialty) &&
        (!featuredOnly || v.featured),
    )
    .sort((a, b) => {
      if (sort === "oldest") return a.sessionDate.localeCompare(b.sessionDate);
      if (sort === "views") return viewCount(b) - viewCount(a);
      if (sort === "duration") return b.duration - a.duration;
      return b.sessionDate.localeCompare(a.sessionDate);
    });

  const handleWatch = (v) => {
    if (!hasSessionAccess(v, registrations, currentDoctor.id)) {
      toast("Approved session registration is required to watch this recording.", "info");
      const ses = look.session[v.sessionId];
      if (ses) setDetailSession(ses);
      return;
    }
    markWatched(currentDoctor.id, v.id);
    setActiveLesson(v);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recorded Sessions"
        subtitle="Enter the lecture theatre for on-demand masterclasses, case discussions and clinical pearls."
      />

      {featured.length > 0 && (
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-extrabold text-navy">
              <Icon name="star" size={16} className="text-warning" />
              Featured Masterclasses
            </h2>
            <Button
              variant={featuredOnly ? "primary" : "outline"}
              size="sm"
              onClick={() => setFeaturedOnly((f) => !f)}
            >
              {featuredOnly ? "Showing Featured Only" : "Filter Featured"}
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {featured.map((v) => {
              const seen = watched.some(
                (w) => w.doctorId === currentDoctor.id && w.recordingId === v.id,
              );
              const guides = materials.filter(
                (m) => m.status === "Published" && v.sessionId && m.sessionId === v.sessionId,
              ).length;
              return (
                <div
                  key={v.id}
                  className="flex flex-col gap-4 rounded-2xl border border-primary/25 bg-card p-4 shadow-card sm:flex-row sm:items-center"
                >
                  <div className="relative shrink-0 overflow-hidden rounded-xl">
                    <Thumb
                      src={v.thumbnail}
                      alt={v.title}
                      icon="play"
                      className="h-36 w-full sm:h-32 sm:w-48"
                    />
                    <span className="absolute right-2 bottom-2 rounded-md bg-navy/85 px-1.5 py-0.5 text-[11px] font-bold text-white">
                      {fmtDuration(v.duration)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <Badge tone="warning" dot={false}>
                        Featured
                      </Badge>
                      <Badge tone="primary" dot={false}>
                        {v.specialty}
                      </Badge>
                      {seen && <Badge tone="success">Watched</Badge>}
                    </div>
                    <h3 className="mt-2 truncate text-base font-bold text-navy">{v.title}</h3>
                    <p className="truncate text-xs text-muted-foreground">
                      {v.speaker} · {fmtDate(v.sessionDate)} {guides ? `· ${guides} guides` : ""}
                    </p>
                    <Button size="sm" icon="play" className="mt-3" onClick={() => handleWatch(v)}>
                      Watch Now
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Specialty Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSpecialty("All")}
          aria-pressed={specialty === "All"}
          className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
            specialty === "All"
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:bg-muted"
          }`}
        >
          All Specialties
        </button>
        {SPECIALTIES.map((sp) => (
          <button
            key={sp}
            type="button"
            onClick={() => setSpecialty(specialty === sp ? "All" : sp)}
            aria-pressed={specialty === sp}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
              specialty === sp
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-foreground hover:bg-muted"
            }`}
          >
            {sp}
          </button>
        ))}
      </div>

      <Card>
        <div className="grid gap-3 sm:grid-cols-3">
          <SearchInput value={q} onChange={setQ} placeholder="Search lectures or speakers" />
          <Select
            label="Filter by specialty"
            value={specialty}
            onChange={setSpecialty}
            options={[{ value: "All", label: "All specialties" }, ...SPECIALTIES]}
          />
          <Select
            label="Sort recordings"
            value={sort}
            onChange={setSort}
            options={[
              { value: "newest", label: "Sort: Newest first" },
              { value: "oldest", label: "Sort: Oldest first" },
              { value: "views", label: "Sort: Most viewed" },
              { value: "duration", label: "Sort: Longest duration" },
            ]}
          />
        </div>
      </Card>

      {rows.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((v) => {
            const seen = watched.some(
              (w) => w.doctorId === currentDoctor.id && w.recordingId === v.id,
            );
            const unlocked = hasSessionAccess(v, registrations, currentDoctor.id);
            return (
              <article
                key={v.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-md"
              >
                <div className="relative">
                  <Thumb src={v.thumbnail} alt={v.title} icon="play" className="h-44 w-full" />
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-navy/20 transition-colors group-hover:bg-navy/35">
                    <span className="flex size-12 items-center justify-center rounded-full bg-card/95 text-primary shadow-md">
                      <Icon name={unlocked ? "play" : "lock"} size={18} />
                    </span>
                  </div>
                  <span className="absolute right-3 bottom-3 rounded-md bg-navy/85 px-2 py-0.5 text-xs font-bold text-white">
                    {fmtDuration(v.duration)}
                  </span>
                  {v.featured && (
                    <span className="absolute top-3 left-3 rounded-full bg-warning px-2.5 py-0.5 text-xs font-bold text-navy">
                      Featured
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone="primary" dot={false}>
                      {v.specialty}
                    </Badge>
                    {seen ? (
                      <Badge tone="success">Watched</Badge>
                    ) : !unlocked ? (
                      <Badge tone="warning">Registrants Only</Badge>
                    ) : null}
                  </div>
                  <h3 className="mt-3 line-clamp-2 text-base font-bold text-navy">{v.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
                    {v.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                    <span className="truncate font-medium text-foreground">{v.speaker}</span>
                    <span className="shrink-0">{fmtDate(v.sessionDate)}</span>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
                    <span className="text-xs text-muted-foreground">{viewCount(v)} views</span>
                    <Button
                      size="sm"
                      variant={unlocked ? "primary" : "outline"}
                      icon={unlocked ? "play" : "lock"}
                      onClick={() => handleWatch(v)}
                    >
                      {unlocked ? (seen ? "Watch Again" : "Watch Now") : "View Session"}
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon="playCircle"
            title="No recordings match"
            text="Try clearing the search or choosing another specialty."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQ("");
                  setSpecialty("All");
                  setFeaturedOnly(false);
                }}
              >
                Reset filters
              </Button>
            }
          />
        </Card>
      )}

      {detailSession && (
        <SessionDetailModal session={detailSession} onClose={() => setDetailSession(null)} />
      )}
    </div>
  );
}
