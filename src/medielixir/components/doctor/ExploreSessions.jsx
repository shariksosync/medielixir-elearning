import { useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { SPECIALTIES, fmtDate, fmtDuration, fmtTime, matches, today } from "../../utils/helpers.js";
import { canRegister, findRegistration, holdsSeat, seatsLeft } from "../../utils/rules.js";
import Icon from "../common/Icon.jsx";
import {
  Avatar,
  Badge,
  Button,
  Card,
  EmptyState,
  Modal,
  PageHeader,
  ProgressBar,
  SearchInput,
  Select,
  StatusBadge,
  Tabs,
  Thumb,
  inputClass,
} from "../common/ui.jsx";
import SessionDetailModal from "./SessionDetailModal.jsx";

export default function ExploreSessions() {
  const {
    currentDoctor,
    sessions,
    registrations,
    materials,
    params,
    registerForSession,
    navigate,
    toast,
  } = useApp();
  const [q, setQ] = useState(params.q || "");
  const [specialty, setSpecialty] = useState(params.specialty || "All");
  const [statusTab, setStatusTab] = useState("All");
  const [dateFilter, setDateFilter] = useState("");
  const [detailSession, setDetailSession] = useState(null);
  const [confirmed, setConfirmed] = useState(null);

  if (!currentDoctor) return null;

  const visibleStatuses = ["Live", "Upcoming", "Published", "Completed", "Cancelled"];
  const rows = sessions
    .filter((s) => s.status !== "Draft")
    .filter((s) => {
      if (statusTab === "Open" && !["Live", "Upcoming", "Published"].includes(s.status))
        return false;
      if (statusTab !== "All" && statusTab !== "Open" && s.status !== statusTab) return false;
      return (
        matches(q, s.title, s.description, s.speaker, s.specialty) &&
        (specialty === "All" || s.specialty === specialty) &&
        (!dateFilter || s.date === dateFilter)
      );
    })
    .sort((a, b) => {
      if (a.status === "Live" && b.status !== "Live") return -1;
      if (b.status === "Live" && a.status !== "Live") return 1;
      if (a.featured !== b.featured) return Number(b.featured) - Number(a.featured);
      return (a.date + a.startTime).localeCompare(b.date + b.startTime);
    });

  const handleRegister = (s) => {
    const res = registerForSession(currentDoctor.id, s.id);
    if (!res.ok) {
      toast(res.reason, "error");
      return;
    }
    setConfirmed({ session: s, status: res.status });
    toast(
      res.status === "Approved"
        ? `Confirmed for “${s.title}”.`
        : `Registered for “${s.title}” (Pending approval).`,
    );
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Explore Sessions"
        subtitle="Discover live clinical masterclasses and interactive CME courses led by senior specialists."
      >
        <Button variant="outline" icon="clipboard" onClick={() => navigate("registrations")}>
          My Learning Schedule
        </Button>
      </PageHeader>

      {/* Specialty Discovery Chips */}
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

      {/* Filters Bar */}
      <Card>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <Tabs
            tabs={[
              { value: "All", label: "All Sessions" },
              { value: "Open", label: "Live & Upcoming" },
              ...visibleStatuses.slice(3).map((st) => ({ value: st, label: st })),
            ]}
            value={statusTab}
            onChange={setStatusTab}
          />
          <div className="grid gap-3 sm:grid-cols-3 lg:w-[540px]">
            <SearchInput value={q} onChange={setQ} placeholder="Search topic or faculty" />
            <Select
              label="Filter by session status"
              value={statusTab}
              onChange={setStatusTab}
              options={[
                { value: "All", label: "All statuses" },
                { value: "Open", label: "Live & Upcoming" },
                ...visibleStatuses,
              ]}
            />
            <div className="flex items-center gap-2">
              <input
                type="date"
                aria-label="Filter by session date"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className={inputClass}
              />
              {dateFilter && (
                <Button variant="ghost" size="sm" onClick={() => setDateFilter("")}>
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>

      {rows.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((s) => {
            const reg = findRegistration(registrations, currentDoctor.id, s.id);
            const seats = seatsLeft(s, registrations);
            const taken = registrations.filter((r) => r.sessionId === s.id && holdsSeat(r)).length;
            const guideCount = materials.filter(
              (m) => m.status === "Published" && m.sessionId === s.id,
            ).length;
            const check = canRegister(s, registrations, currentDoctor.id, today());
            const isRegistered = reg && reg.status !== "Cancelled";

            return (
              <article
                key={s.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-md"
              >
                <div className="relative">
                  <Thumb src={s.thumbnail} alt={s.title} className="h-44 w-full" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    <span className="rounded-full bg-card/95 shadow-xs">
                      <StatusBadge status={s.status} />
                    </span>
                    {s.featured && (
                      <span className="rounded-full bg-card/95 shadow-xs">
                        <Badge tone="warning" dot={false}>
                          Featured
                        </Badge>
                      </span>
                    )}
                  </div>
                  <div className="absolute right-3 bottom-3 left-3 flex items-center justify-between text-xs font-bold text-white">
                    <span>
                      {fmtDate(s.date)} · {fmtTime(s.startTime)}
                    </span>
                    <span className="rounded-md bg-white/15 px-2 py-0.5 backdrop-blur-xs">
                      {fmtDuration(s.duration)}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Badge tone="primary" dot={false}>
                      {s.specialty}
                    </Badge>
                    {guideCount > 0 && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                        <Icon name="fileText" size={13} className="text-primary" />
                        {guideCount} {guideCount === 1 ? "guide" : "guides"}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 line-clamp-2 text-lg font-bold text-navy">{s.title}</h2>
                  <p className="mt-1.5 line-clamp-2 text-sm text-muted-foreground">
                    {s.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2.5">
                    <Avatar name={s.speaker} src={s.speakerImage} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-foreground">{s.speaker}</p>
                      {s.speakerDesignation && (
                        <p className="truncate text-xs text-muted-foreground">
                          {s.speakerDesignation}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4 space-y-1.5 rounded-xl bg-muted/50 p-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-muted-foreground">Cohort Seats</span>
                      <span className="font-bold text-navy">
                        {seats} of {s.maxParticipants} left
                      </span>
                    </div>
                    <ProgressBar
                      value={taken}
                      max={Number(s.maxParticipants || 1)}
                      tone={seats < 15 ? "bg-warning" : "bg-primary"}
                    />
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-border pt-4">
                    {isRegistered ? (
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-muted-foreground">
                          Enrollment:
                        </span>
                        <StatusBadge status={reg.status} />
                      </div>
                    ) : (
                      <span className="text-xs text-muted-foreground">
                        {check.ok ? "Open for enrollment" : check.reason}
                      </span>
                    )}
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2">
                    <Button variant="outline" size="sm" onClick={() => setDetailSession(s)}>
                      View Details
                    </Button>
                    {isRegistered ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        icon="checkCircle"
                        onClick={() => navigate("registrations")}
                      >
                        Registered
                      </Button>
                    ) : (
                      <Button size="sm" disabled={!check.ok} onClick={() => handleRegister(s)}>
                        Register Now
                      </Button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon="search"
            title="No matching courses"
            text="Try selecting another medical specialty or clearing your filters."
            action={
              <Button
                variant="outline"
                onClick={() => {
                  setQ("");
                  setSpecialty("All");
                  setStatusTab("All");
                  setDateFilter("");
                }}
              >
                Reset filters
              </Button>
            }
          />
        </Card>
      )}

      {detailSession && (
        <SessionDetailModal
          session={detailSession}
          onClose={() => setDetailSession(null)}
          onRegistered={(s, st) => {
            setDetailSession(null);
            setConfirmed({ session: s, status: st });
          }}
        />
      )}

      {confirmed && (
        <Modal
          title="Registration Confirmation"
          size="sm"
          onClose={() => setConfirmed(null)}
          footer={
            <>
              <Button variant="outline" onClick={() => setConfirmed(null)}>
                Close
              </Button>
              <Button
                onClick={() => {
                  setConfirmed(null);
                  navigate("registrations");
                }}
              >
                Go to My Registrations
              </Button>
            </>
          }
        >
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2 text-success">
              <Icon name="checkCircle" size={20} />
              <span className="font-bold text-navy">Enrollment confirmed!</span>
            </div>
            <p className="font-semibold text-foreground">{confirmed.session.title}</p>
            <p className="text-muted-foreground">
              {fmtDate(confirmed.session.date)} · {fmtTime(confirmed.session.startTime)} ·{" "}
              {confirmed.session.speaker}
            </p>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-xs font-semibold text-muted-foreground">Current Status:</span>
              <StatusBadge status={confirmed.status} />
            </div>
            <p className="rounded-lg bg-muted p-3 text-xs text-muted-foreground">
              {confirmed.status === "Approved"
                ? "Your seat is approved. You can enter the classroom directly from My Registrations or Live Classes."
                : "Your enrollment is pending admin approval. Once approved, the Google Meet classroom link unlocks automatically."}
            </p>
          </div>
        </Modal>
      )}
    </div>
  );
}
