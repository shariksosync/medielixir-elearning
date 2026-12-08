import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { SPECIALTIES, fmtDate, fmtDuration, fmtTime, today } from "../../utils/helpers.js";
import {
  doctorLearningStats,
  findRegistration,
  hasSessionAccess,
  notificationVisibleTo,
} from "../../utils/rules.js";
import { useLookups } from "../../utils/useLookups.js";
import Icon from "../common/Icon.jsx";
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  ProgressRing,
  SectionHeading,
  StatusBadge,
  Thumb,
} from "../common/ui.jsx";
import { materialUrl } from "../admin/Materials.jsx";
import SessionDetailModal from "./SessionDetailModal.jsx";

export default function DoctorDashboard() {
  const {
    currentDoctor,
    sessions,
    registrations,
    attendance,
    recordings,
    watched,
    materials,
    downloads,
    educators,
    notifications,
    content,
    navigate,
    markWatched,
    markDownloaded,
    markNotificationRead,
    toast,
  } = useApp();
  const look = useLookups();

  const [detailSession, setDetailSession] = useState(null);

  if (!currentDoctor) return null;

  const stats = doctorLearningStats(currentDoctor.id, {
    sessions,
    registrations,
    attendance,
    recordings,
    watched,
    downloads,
  });

  const upcomingSessions = sessions
    .filter((s) => ["Live", "Upcoming", "Published"].includes(s.status) && s.date >= today())
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));

  const activeLive = upcomingSessions.find(
    (s) =>
      s.status === "Live" &&
      findRegistration(registrations, currentDoctor.id, s.id)?.status === "Approved",
  );
  const nextScheduled =
    activeLive ||
    upcomingSessions.find(
      (s) => findRegistration(registrations, currentDoctor.id, s.id)?.status === "Approved",
    ) ||
    upcomingSessions[0];

  const continueLearning = recordings
    .filter((v) => v.status === "Published" && hasSessionAccess(v, registrations, currentDoctor.id))
    .sort((a, b) => {
      const aSeen = stats.myWatched.some((w) => w.recordingId === a.id) ? 1 : 0;
      const bSeen = stats.myWatched.some((w) => w.recordingId === b.id) ? 1 : 0;
      if (aSeen !== bSeen) return aSeen - bSeen;
      return Number(b.featured) - Number(a.featured);
    })
    .slice(0, 3);

  const recommendedMaterials = materials
    .filter((m) => m.status === "Published")
    .sort((a, b) => {
      const aSpec = look.session[a.sessionId]?.specialty === currentDoctor.specialization ? 1 : 0;
      const bSpec = look.session[b.sessionId]?.specialty === currentDoctor.specialization ? 1 : 0;
      if (aSpec !== bSpec) return bSpec - aSpec;
      return b.publishDate.localeCompare(a.publishDate);
    })
    .slice(0, 4);

  const visibleNotifications = notifications
    .filter((n) => notificationVisibleTo(n, currentDoctor, registrations))
    .sort((a, b) => b.date.localeCompare(a.date));
  const unreadCount = visibleNotifications.filter(
    (n) => !n.readBy.includes(currentDoctor.id),
  ).length;

  const welcomeName = currentDoctor.name.startsWith("Dr.")
    ? currentDoctor.name
    : `Dr. ${currentDoctor.name}`;
  const cmeTargetHours = 10;

  const openLesson = (v) => {
    if (!hasSessionAccess(v, registrations, currentDoctor.id)) {
      toast("Approved session registration is required to watch this recording.", "info");
      const ses = look.session[v.sessionId];
      if (ses) setDetailSession(ses);
      return;
    }
    markWatched(currentDoctor.id, v.id);
    navigate("recordings", { watchId: v.id });
  };

  const openMaterial = (m) => {
    if (!hasSessionAccess(m, registrations, currentDoctor.id)) {
      toast("Approved session registration is required to open this resource.", "info");
      const ses = look.session[m.sessionId];
      if (ses) setDetailSession(ses);
      return;
    }
    markDownloaded(currentDoctor.id, m.id);
    window.open(materialUrl(m), "_blank", "noopener");
    toast(`Opened “${m.title}”.`, "info");
  };

  return (
    <div className="space-y-8">
      {content.announcementEnabled && content.announcement && (
        <div className="flex flex-col gap-2 rounded-2xl border border-primary/25 bg-primary/10 px-4 py-3 text-sm text-navy sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2.5">
            <Icon name="sparkles" size={18} className="mt-0.5 text-primary" />
            <p className="font-medium">{content.announcement}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => navigate("explore")}>
            Browse Courses
          </Button>
        </div>
      )}

      {/* Academy Hero + CME Progress Tracker */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="relative overflow-hidden rounded-3xl bg-navy p-6 text-navy-foreground shadow-card sm:p-8 lg:col-span-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald">
            <Icon name="graduationCap" size={14} />
            {content.welcomeBanner}
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Welcome Back, {welcomeName}
          </h1>
          <p className="mt-1 text-sm font-semibold text-white/90">{content.heading}</p>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-navy-foreground/75">
            {content.description}
          </p>

          {nextScheduled ? (
            <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 sm:flex-row sm:items-center">
              <Thumb
                src={nextScheduled.thumbnail}
                alt=""
                className="h-24 w-full shrink-0 rounded-xl sm:h-18 sm:w-28"
              />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald px-2 py-0.5 text-[10px] font-bold text-navy">
                    {nextScheduled.status === "Live"
                      ? "LIVE CLASSROOM NOW"
                      : "NEXT SCHEDULED CLASS"}
                  </span>
                  <span className="text-xs font-semibold text-white/80">
                    {nextScheduled.specialty}
                  </span>
                </div>
                <p className="mt-1 truncate text-sm font-bold text-white">{nextScheduled.title}</p>
                <p className="truncate text-xs text-navy-foreground/75">
                  {fmtDate(nextScheduled.date)} · {fmtTime(nextScheduled.startTime)} ·{" "}
                  {nextScheduled.speaker}
                </p>
              </div>
              <div className="flex shrink-0 gap-2">
                {activeLive?.meetUrl ? (
                  <Button
                    variant="success"
                    size="sm"
                    icon="external"
                    onClick={() => window.open(activeLive.meetUrl, "_blank", "noopener")}
                  >
                    Join Classroom
                  </Button>
                ) : (
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => setDetailSession(nextScheduled)}
                  >
                    View Class
                  </Button>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="success" icon="compass" onClick={() => navigate("explore")}>
                Explore Sessions
              </Button>
              <Button
                variant="outline"
                icon="playCircle"
                className="border-white/20 bg-white/10 text-white hover:bg-white/20"
                onClick={() => navigate("recordings")}
              >
                Watch Lectures
              </Button>
            </div>
          )}
        </section>

        {/* CME Learning Progress Ring Card */}
        <Card className="flex flex-col justify-between lg:col-span-4">
          <div>
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                CME Learning Goal
              </p>
              <Badge tone="success" dot={false}>
                {currentDoctor.specialization}
              </Badge>
            </div>
            <div className="mt-4 flex items-center gap-4">
              <ProgressRing
                value={stats.hoursLearned}
                max={cmeTargetHours}
                size={76}
                stroke={7}
                tone="text-primary"
                centerText={`${stats.hoursLearned}h`}
              />
              <div className="min-w-0">
                <p className="text-lg font-extrabold text-navy">
                  {stats.hoursLearned} / {cmeTargetHours} hrs
                </p>
                <p className="text-xs text-muted-foreground">
                  {fmtDuration(stats.totalMinutes)} completed this cycle
                </p>
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center">
            <button
              type="button"
              onClick={() => navigate("registrations")}
              className="rounded-xl bg-muted/60 px-2 py-2.5 hover:bg-muted"
            >
              <p className="text-lg font-extrabold text-navy">{stats.activeRegs.length}</p>
              <p className="text-[11px] font-semibold text-muted-foreground">Enrolled</p>
            </button>
            <button
              type="button"
              onClick={() => navigate("profile")}
              className="rounded-xl bg-muted/60 px-2 py-2.5 hover:bg-muted"
            >
              <p className="text-lg font-extrabold text-emerald">{stats.attended.length}</p>
              <p className="text-[11px] font-semibold text-muted-foreground">Attended</p>
            </button>
            <button
              type="button"
              onClick={() => navigate("recordings")}
              className="rounded-xl bg-muted/60 px-2 py-2.5 hover:bg-muted"
            >
              <p className="text-lg font-extrabold text-primary">{stats.myWatched.length}</p>
              <p className="text-[11px] font-semibold text-muted-foreground">Watched</p>
            </button>
          </div>
        </Card>
      </div>

      {/* Specialty Tracks */}
      <section>
        <SectionHeading
          title="Browse by Medical Specialty"
          subtitle="Jump directly into live masterclasses and clinical topics in your field."
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("explore")}>
              Full catalog →
            </Button>
          }
        />
        <div className="mt-3 flex flex-wrap gap-2">
          {SPECIALTIES.map((sp) => (
            <button
              key={sp}
              type="button"
              onClick={() => navigate("explore", { specialty: sp })}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${
                sp === currentDoctor.specialization
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5"
              }`}
            >
              {sp === currentDoctor.specialization && <Icon name="star" size={12} />}
              {sp}
            </button>
          ))}
        </div>
      </section>

      {/* Continue Learning Video Shelf */}
      <section>
        <SectionHeading
          title="Continue Watching Lectures"
          subtitle="Pick up recorded specialty masterclasses in the classroom theatre."
          action={
            <Button variant="outline" size="sm" onClick={() => navigate("recordings")}>
              Video Library
            </Button>
          }
        />
        {continueLearning.length ? (
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
            {continueLearning.map((v) => {
              const isWatched = stats.myWatched.some((w) => w.recordingId === v.id);
              return (
                <article
                  key={v.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-md"
                >
                  <button
                    type="button"
                    onClick={() => openLesson(v)}
                    className="relative block w-full overflow-hidden text-left"
                  >
                    <Thumb src={v.thumbnail} alt={v.title} icon="play" className="h-44 w-full" />
                    <div className="absolute inset-0 flex items-center justify-center bg-navy/25 transition-colors group-hover:bg-navy/40">
                      <span className="flex size-12 items-center justify-center rounded-full bg-card/95 text-primary shadow-md">
                        <Icon name="play" size={18} />
                      </span>
                    </div>
                    <span className="absolute right-3 bottom-3 rounded-md bg-navy/85 px-2 py-0.5 text-xs font-bold text-white">
                      {fmtDuration(v.duration)}
                    </span>
                  </button>
                  <div className="flex flex-1 flex-col p-4">
                    <div className="flex items-center justify-between gap-2">
                      <Badge tone="primary" dot={false}>
                        {v.specialty}
                      </Badge>
                      {isWatched && <Badge tone="success">Watched</Badge>}
                    </div>
                    <h3 className="mt-2.5 line-clamp-2 text-sm font-bold text-navy">{v.title}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">{v.speaker}</p>
                    <div className="mt-auto pt-4">
                      <Button
                        size="sm"
                        variant="outline"
                        icon="playCircle"
                        className="w-full"
                        onClick={() => openLesson(v)}
                      >
                        {isWatched ? "Revisit Lecture" : "Start Lecture"}
                      </Button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <Card className="mt-4">
            <EmptyState
              icon="playCircle"
              title="No lectures available"
              text="Published recordings will appear here."
            />
          </Card>
        )}
      </section>

      {/* Upcoming Masterclasses + Notifications */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card
          title="Upcoming Live Masterclasses"
          className="lg:col-span-2"
          padded={false}
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("explore")}>
              Explore all
            </Button>
          }
        >
          {upcomingSessions.length ? (
            <ul className="divide-y divide-border">
              {upcomingSessions.slice(0, 4).map((s) => {
                const reg = findRegistration(registrations, currentDoctor.id, s.id);
                return (
                  <li
                    key={s.id}
                    className="flex min-w-0 flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-5"
                  >
                    <Thumb
                      src={s.thumbnail}
                      alt=""
                      className="h-32 w-full shrink-0 rounded-xl sm:h-16 sm:w-24"
                    />
                    <div className="w-full min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <StatusBadge status={s.status} />
                        <Badge tone="primary" dot={false}>
                          {s.specialty}
                        </Badge>
                        {reg && reg.status !== "Cancelled" && <StatusBadge status={reg.status} />}
                      </div>
                      <p className="mt-1 truncate text-sm font-bold text-navy">{s.title}</p>
                      <p className="truncate text-xs text-muted-foreground">
                        {fmtDate(s.date)} · {fmtTime(s.startTime)} · {s.speaker}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {s.status === "Live" && reg?.status === "Approved" && s.meetUrl ? (
                        <Button
                          size="sm"
                          variant="success"
                          icon="external"
                          onClick={() => window.open(s.meetUrl, "_blank", "noopener")}
                        >
                          Join Meet
                        </Button>
                      ) : (
                        <Button size="sm" variant="outline" onClick={() => setDetailSession(s)}>
                          Syllabus
                        </Button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState
              icon="calendar"
              title="No upcoming live classes"
              text="Check back soon for upcoming clinical sessions."
            />
          )}
        </Card>

        <Card
          title={`Notifications${unreadCount ? ` (${unreadCount})` : ""}`}
          padded={false}
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("notifications")}>
              See all
            </Button>
          }
        >
          {visibleNotifications.length ? (
            <ul className="divide-y divide-border">
              {visibleNotifications.slice(0, 4).map((n) => {
                const isRead = n.readBy.includes(currentDoctor.id);
                return (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => {
                        if (!isRead) markNotificationRead(n.id, currentDoctor.id);
                        navigate("notifications");
                      }}
                      className={`flex w-full items-start gap-3 px-5 py-3.5 text-left hover:bg-muted/50 ${!isRead ? "bg-primary/5" : ""}`}
                    >
                      <span
                        className={`mt-1.5 size-2 shrink-0 rounded-full ${isRead ? "bg-border" : "bg-primary"}`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold text-foreground">{n.title}</p>
                        <p className="line-clamp-2 text-xs text-muted-foreground">{n.message}</p>
                        <p className="mt-1 text-[11px] text-muted-foreground">{fmtDate(n.date)}</p>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>
          ) : (
            <EmptyState
              icon="bell"
              title="No notifications"
              text="Announcements from Medielixir will appear here."
            />
          )}
        </Card>
      </div>

      {/* Faculty Spotlight + Clinical Resources */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <section className="space-y-4 lg:col-span-7">
          <SectionHeading
            title="Learn from Specialist Faculty"
            subtitle="Senior Indian clinicians teaching evidence-based care."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {educators.slice(0, 4).map((ed) => (
              <Card key={ed.id} className="flex flex-col justify-between">
                <div className="flex items-start gap-3">
                  <Avatar name={ed.name} src={ed.image} size="lg" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-navy">{ed.name}</p>
                    <p className="line-clamp-1 text-xs text-muted-foreground">{ed.designation}</p>
                    <div className="mt-1.5">
                      <Badge tone="primary" dot={false}>
                        {ed.specialization}
                      </Badge>
                    </div>
                  </div>
                </div>
                <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {ed.qualification} · {ed.experience} — {ed.bio}
                </p>
                <Button
                  size="sm"
                  variant="ghost"
                  className="mt-3 justify-start px-0 text-primary"
                  onClick={() => navigate("explore", { specialty: ed.specialization })}
                >
                  Explore {ed.specialization} classes →
                </Button>
              </Card>
            ))}
          </div>
        </section>

        <Card
          title="Recommended Clinical Guides"
          className="lg:col-span-5"
          padded={false}
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("materials")}>
              All guides
            </Button>
          }
        >
          <ul className="divide-y divide-border">
            {recommendedMaterials.map((m) => {
              const opened = downloads.some(
                (d) => d.doctorId === currentDoctor.id && d.materialId === m.id,
              );
              return (
                <li key={m.id} className="flex items-center gap-3 px-5 py-3.5">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-extrabold text-primary">
                    {m.fileType}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold text-foreground">{m.title}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {m.category} {opened ? "· Accessed" : ""}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    icon="download"
                    onClick={() => openMaterial(m)}
                  >
                    Open
                  </Button>
                </li>
              );
            })}
          </ul>
        </Card>
      </div>

      {detailSession && (
        <SessionDetailModal session={detailSession} onClose={() => setDetailSession(null)} />
      )}
    </div>
  );
}
