import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { downloadICS } from "../../utils/calendarExport.js";
import { copyText, fmtDate, fmtDuration, fmtTime, matches, parseISO } from "../../utils/helpers.js";
import { useLookups } from "../../utils/useLookups.js";
import Icon from "../common/Icon.jsx";
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  PageHeader,
  SearchInput,
  StatusBadge,
  Tabs,
  Thumb,
} from "../common/ui.jsx";
import SessionDetailModal from "./SessionDetailModal.jsx";

export default function MyRegistrations() {
  const {
    currentDoctor,
    registrations,
    materials,
    settings,
    setRegistrationStatus,
    navigate,
    confirm,
    toast,
  } = useApp();
  const look = useLookups();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState("All");
  const [detailSession, setDetailSession] = useState(null);

  if (!currentDoctor) return null;

  const allMine = registrations
    .filter((r) => r.doctorId === currentDoctor.id)
    .map((r) => ({ ...r, session: look.session[r.sessionId] }))
    .filter((r) => r.session)
    .sort((a, b) =>
      (b.session.date + b.session.startTime).localeCompare(a.session.date + a.session.startTime),
    );

  const rows = allMine.filter(
    (r) =>
      matches(q, r.session.title, r.session.speaker, r.session.specialty) &&
      (status === "All" || r.status === status),
  );

  const cancelReg = (r) => {
    confirm({
      title: "Cancel registration?",
      danger: true,
      confirmLabel: "Cancel registration",
      message: `Cancel your enrollment for “${r.session.title}”? Your seat will be released.`,
      onConfirm: () => {
        setRegistrationStatus(r.id, "Cancelled");
        toast("Registration cancelled.", "info");
      },
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Registrations"
        subtitle="Your enrolled clinical classes, upcoming schedule, calendar exports and classroom links."
      >
        <Button icon="compass" onClick={() => navigate("explore")}>
          Explore Courses
        </Button>
      </PageHeader>

      <Card>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Tabs
            tabs={[
              { value: "All", label: `All (${allMine.length})` },
              {
                value: "Approved",
                label: `Approved (${allMine.filter((r) => r.status === "Approved").length})`,
              },
              {
                value: "Pending",
                label: `Pending (${allMine.filter((r) => r.status === "Pending").length})`,
              },
              {
                value: "Cancelled",
                label: `Cancelled (${allMine.filter((r) => r.status === "Cancelled").length})`,
              },
            ]}
            value={status}
            onChange={setStatus}
          />
          <SearchInput
            value={q}
            onChange={setQ}
            placeholder="Search your enrolled classes"
            className="lg:w-80"
          />
        </div>
      </Card>

      {rows.length ? (
        <div className="space-y-4">
          {rows.map((r) => {
            const s = r.session;
            const guideCount = materials.filter(
              (m) => m.status === "Published" && m.sessionId === s.id,
            ).length;
            const monthShort = parseISO(s.date).toLocaleDateString("en-IN", { month: "short" });
            const canJoin = r.status === "Approved" && Boolean(s.meetUrl);

            return (
              <Card key={r.id} className="overflow-hidden" padded={false}>
                <div className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center">
                  {/* Visual Thumbnail + Calendar Date Badge */}
                  <div className="flex items-center gap-3 sm:shrink-0">
                    <div className="flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <span className="text-xl leading-none font-extrabold">
                        {Number(s.date.slice(8))}
                      </span>
                      <span className="mt-1 text-[11px] font-bold uppercase">{monthShort}</span>
                    </div>
                    <Thumb
                      src={s.thumbnail}
                      alt={s.title}
                      className="h-20 w-32 shrink-0 rounded-xl"
                    />
                  </div>

                  {/* Course & Faculty Details */}
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={r.status} />
                      <StatusBadge status={s.status} />
                      <Badge tone="primary" dot={false}>
                        {s.specialty}
                      </Badge>
                      {guideCount > 0 && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                          <Icon name="fileText" size={13} className="text-primary" />
                          {guideCount} study {guideCount === 1 ? "guide" : "guides"}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => setDetailSession(s)}
                      className="block text-left text-base font-extrabold text-navy hover:text-primary"
                    >
                      {s.title}
                    </button>

                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
                        <Avatar name={s.speaker} src={s.speakerImage} size="sm" />
                        {s.speaker}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Icon name="clock" size={13} className="text-primary" />
                        {fmtDate(s.date)} · {fmtTime(s.startTime)} – {fmtTime(s.endTime)} (
                        {fmtDuration(s.duration)})
                      </span>
                    </div>
                  </div>

                  {/* Classroom Actions */}
                  <div className="flex flex-wrap items-center gap-2 border-t border-border pt-3 lg:shrink-0 lg:border-t-0 lg:pt-0">
                    {canJoin ? (
                      <>
                        <Button
                          size="sm"
                          variant={s.status === "Live" ? "success" : "primary"}
                          icon="external"
                          onClick={() => window.open(s.meetUrl, "_blank", "noopener")}
                        >
                          Join Meet (Demo)
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          icon="copy"
                          onClick={async () => {
                            const ok = await copyText(s.meetUrl);
                            toast(ok ? "Meeting link copied." : "Could not copy link.", "info");
                          }}
                        >
                          Copy
                        </Button>
                      </>
                    ) : (
                      <span className="rounded-lg bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground">
                        {r.status === "Approved" ? "Link pending" : "Link unlocks on approval"}
                      </span>
                    )}

                    <Button
                      size="sm"
                      variant="outline"
                      icon="calendarPlus"
                      onClick={() => {
                        downloadICS(s);
                        toast("Calendar event (.ics) downloaded.", "info");
                      }}
                    >
                      Calendar
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => setDetailSession(s)}>
                      Syllabus
                    </Button>
                    {settings.allowCancellation &&
                      (r.status === "Pending" || r.status === "Approved") &&
                      s.status !== "Completed" && (
                        <Button
                          size="sm"
                          variant="dangerOutline"
                          icon="x"
                          onClick={() => cancelReg(r)}
                        >
                          Cancel
                        </Button>
                      )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon="clipboard"
            title="No enrolled classes found"
            text="Browse upcoming clinical masterclasses in Explore Sessions to reserve your seat."
            action={<Button onClick={() => navigate("explore")}>Explore Sessions</Button>}
          />
        </Card>
      )}

      {detailSession && (
        <SessionDetailModal session={detailSession} onClose={() => setDetailSession(null)} />
      )}
    </div>
  );
}
