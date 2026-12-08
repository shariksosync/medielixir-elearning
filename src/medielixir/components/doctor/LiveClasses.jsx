import { useEffect, useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { downloadICS } from "../../utils/calendarExport.js";
import {
  fmtCountdown,
  fmtDate,
  fmtDuration,
  fmtTime,
  sessionStart,
  today,
} from "../../utils/helpers.js";
import { canRegister, findRegistration } from "../../utils/rules.js";
import Icon from "../common/Icon.jsx";
import {
  Avatar,
  Badge,
  Button,
  Card,
  DemoNote,
  EmptyState,
  PageHeader,
  StatusBadge,
  Thumb,
} from "../common/ui.jsx";
import SessionDetailModal from "./SessionDetailModal.jsx";

export default function LiveClasses() {
  const { currentDoctor, sessions, registrations, materials, registerForSession, navigate, toast } =
    useApp();
  const [now, setNow] = useState(() => Date.now());
  const [detailSession, setDetailSession] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (!currentDoctor) return null;

  const liveSessions = sessions.filter((s) => s.status === "Live");
  const upcomingClasses = sessions
    .filter((s) => ["Upcoming", "Published"].includes(s.status) && s.date >= today())
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));

  const renderCard = (s, isLive) => {
    const reg = findRegistration(registrations, currentDoctor.id, s.id);
    const isApproved = reg?.status === "Approved";
    const check = canRegister(s, registrations, currentDoctor.id);
    const ms = sessionStart(s).getTime() - now;
    const guides = materials.filter((m) => m.status === "Published" && m.sessionId === s.id).length;

    return (
      <Card key={s.id} className={isLive ? "border-primary/40" : ""}>
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center">
          <div className="relative shrink-0">
            <Thumb
              src={s.thumbnail}
              alt={s.title}
              className="h-40 w-full rounded-xl lg:h-36 lg:w-56"
            />
            {isLive && (
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-destructive px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
                <span className="size-1.5 animate-pulse rounded-full bg-white" />
                ON AIR
              </span>
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={s.status} />
              <Badge tone="primary" dot={false}>
                {s.specialty}
              </Badge>
              {reg && reg.status !== "Cancelled" && (
                <Badge
                  tone={isApproved ? "success" : reg.status === "Pending" ? "warning" : "danger"}
                >
                  Enrollment: {reg.status}
                </Badge>
              )}
              {guides > 0 && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                  <Icon name="fileText" size={13} className="text-primary" />
                  {guides} prep {guides === 1 ? "guide" : "guides"}
                </span>
              )}
            </div>

            <h3 className="text-lg font-extrabold text-navy">{s.title}</h3>
            <p className="line-clamp-2 text-sm text-muted-foreground">{s.description}</p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-foreground">
              <span className="inline-flex items-center gap-2">
                <Avatar name={s.speaker} src={s.speakerImage} size="sm" />
                <span className="font-semibold">{s.speaker}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Icon name="calendar" size={15} className="text-primary" />
                {fmtDate(s.date)}
              </span>
              <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                <Icon name="clock" size={15} className="text-primary" />
                {fmtTime(s.startTime)} – {fmtTime(s.endTime)} ({fmtDuration(s.duration)})
              </span>
            </div>
          </div>

          <div className="flex shrink-0 flex-col gap-2.5 border-t border-border pt-4 lg:w-64 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
            <div className="rounded-xl bg-muted/60 px-3.5 py-2.5 text-center">
              <p className="text-[11px] font-bold tracking-wide text-muted-foreground uppercase">
                {isLive ? "Live Classroom" : "Starts In"}
              </p>
              <p
                className={`mt-0.5 font-mono text-base font-extrabold ${isLive ? "text-destructive" : "text-navy"}`}
              >
                {isLive ? "Live in progress" : fmtCountdown(ms)}
              </p>
            </div>

            {isApproved ? (
              s.meetUrl ? (
                <Button
                  variant={isLive ? "success" : "primary"}
                  icon="external"
                  onClick={() => window.open(s.meetUrl, "_blank", "noopener")}
                >
                  Join Google Meet (Demo)
                </Button>
              ) : (
                <Button variant="outline" disabled>
                  Meeting link pending
                </Button>
              )
            ) : reg?.status === "Pending" ? (
              <Button variant="outline" disabled>
                Awaiting Admin Approval
              </Button>
            ) : check.ok ? (
              <Button
                icon="checkCircle"
                onClick={() => {
                  const res = registerForSession(currentDoctor.id, s.id);
                  if (!res.ok) toast(res.reason, "error");
                  else
                    toast(
                      res.status === "Approved"
                        ? "Approved! You can join now."
                        : "Registered! Pending admin approval.",
                    );
                }}
              >
                Register to Join
              </Button>
            ) : (
              <Button variant="outline" onClick={() => setDetailSession(s)}>
                View Syllabus
              </Button>
            )}

            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" size="sm" onClick={() => setDetailSession(s)}>
                Syllabus
              </Button>
              <Button
                variant="outline"
                size="sm"
                icon="calendarPlus"
                onClick={() => {
                  downloadICS(s);
                  toast("Calendar file (.ics) downloaded.", "info");
                }}
              >
                Calendar
              </Button>
            </div>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Live Classes"
        subtitle="Enter live faculty-led classrooms and track countdowns for your upcoming sessions."
      >
        <Button variant="outline" icon="clipboard" onClick={() => navigate("registrations")}>
          My Registrations
        </Button>
      </PageHeader>

      <DemoNote>
        Google Meet links open sample demonstration URLs in a new tab. Only doctors with an Approved
        registration see the Join Google Meet button.
      </DemoNote>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <span className="size-2.5 animate-pulse rounded-full bg-destructive" />
          <h2 className="text-lg font-extrabold text-navy">
            Currently Live ({liveSessions.length})
          </h2>
        </div>
        {liveSessions.length ? (
          <div className="space-y-4">{liveSessions.map((s) => renderCard(s, true))}</div>
        ) : (
          <Card>
            <EmptyState
              icon="video"
              title="No live classes right now"
              text="Check the upcoming schedule below or explore recorded lectures."
            />
          </Card>
        )}
      </section>

      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-navy">
          Upcoming Classes ({upcomingClasses.length})
        </h2>
        {upcomingClasses.length ? (
          <div className="space-y-4">{upcomingClasses.map((s) => renderCard(s, false))}</div>
        ) : (
          <Card>
            <EmptyState
              icon="calendar"
              title="No upcoming classes scheduled"
              text="Explore the full session catalog or watch recorded lectures."
            />
          </Card>
        )}
      </section>

      {detailSession && (
        <SessionDetailModal session={detailSession} onClose={() => setDetailSession(null)} />
      )}
    </div>
  );
}
