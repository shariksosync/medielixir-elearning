import { useApp } from "../../context/AppContext.jsx";
import {
  fmtDate,
  fmtTime,
  lastMonths,
  parseISO,
  pct,
  timeAgo,
  today,
} from "../../utils/helpers.js";
import { useLookups } from "../../utils/useLookups.js";
import Icon from "../common/Icon.jsx";
import {
  Avatar,
  BarChart,
  BarList,
  Button,
  Card,
  EmptyState,
  PageHeader,
  StatCard,
  StatusBadge,
  Thumb,
} from "../common/ui.jsx";

export default function Overview() {
  const {
    doctors,
    sessions,
    registrations,
    attendance,
    recordings,
    materials,
    activities,
    navigate,
    settings,
  } = useApp();
  const look = useLookups();

  const upcoming = sessions
    .filter((s) => ["Upcoming", "Published", "Live"].includes(s.status) && s.date >= today())
    .sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));
  const completed = sessions.filter((s) => s.status === "Completed");
  const pending = registrations.filter((r) => r.status === "Pending");
  const present = attendance.filter((a) => a.status === "Present").length;

  const months = lastMonths(6);
  const growth = months.map((m) => ({
    label: m.label,
    value: doctors.filter((d) => d.registrationDate.slice(0, 7) <= m.key).length,
  }));
  const sessionMonths = lastMonths(4, 1).map((m) => ({
    label: m.label,
    value: sessions.filter((s) => s.date.slice(0, 7) === m.key).length,
  }));
  const attendanceBySession = sessions
    .map((s) => {
      const rows = attendance.filter((a) => a.sessionId === s.id);
      const p = rows.filter((a) => a.status === "Present").length;
      return {
        label: s.title,
        value: pct(p, rows.length),
        display: `${pct(p, rows.length)}% (${p}/${rows.length})`,
        total: rows.length,
      };
    })
    .filter((x) => x.total);
  const topics = Object.entries(
    registrations.reduce((acc, r) => {
      const sp = look.session[r.sessionId]?.specialty;
      if (sp) acc[sp] = (acc[sp] || 0) + 1;
      return acc;
    }, {}),
  )
    .map(([label, value]) => ({ label, value, display: `${value} registrations` }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6);
  const recentDoctors = [...doctors]
    .sort((a, b) => b.registrationDate.localeCompare(a.registrationDate))
    .slice(0, 5);

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle={`Academic Operations Console · Welcome back, ${settings.adminName.split(" ")[0]}.`}
      >
        <Button variant="outline" icon="chart" onClick={() => navigate("reports")}>
          View reports
        </Button>
        <Button icon="plus" onClick={() => navigate("sessions", { create: true })}>
          New session
        </Button>
      </PageHeader>

      <p className="mb-2.5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
        Learners & Live Classes
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon="users"
          label="Total Registered Doctors"
          value={doctors.length}
          hint={`${doctors.filter((d) => d.status === "Active").length} active accounts`}
        />
        <StatCard
          icon="video"
          label="Total Live Sessions"
          value={sessions.length}
          tone="navy"
          hint="All statuses"
        />
        <StatCard
          icon="calendar"
          label="Upcoming Sessions"
          value={upcoming.length}
          hint="Open or scheduled"
        />
        <StatCard
          icon="checkCircle"
          label="Completed Sessions"
          value={completed.length}
          tone="emerald"
        />
      </div>

      <p className="mt-5 mb-2.5 text-xs font-bold tracking-wider text-muted-foreground uppercase">
        Curriculum Library & Engagement
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon="playCircle"
          label="Total Recorded Videos"
          value={recordings.length}
          tone="navy"
          hint={`${recordings.filter((r) => r.status === "Published").length} published`}
        />
        <StatCard
          icon="book"
          label="Total Learning Materials"
          value={materials.length}
          hint={`${materials.filter((m) => m.status === "Published").length} published`}
        />
        <StatCard
          icon="clock"
          label="Pending Registrations"
          value={pending.length}
          tone="warning"
          hint="Awaiting your review"
        />
        <StatCard
          icon="activity"
          label="Average Attendance Rate"
          value={`${pct(present, attendance.length)}%`}
          tone="emerald"
          hint={`${present} of ${attendance.length} marked present`}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Doctor Registration Growth">
          <p className="mb-4 text-sm text-muted-foreground">
            Total registered doctors at the end of each month.
          </p>
          <BarChart data={growth} />
        </Card>
        <Card title="Monthly Session Statistics">
          <p className="mb-4 text-sm text-muted-foreground">
            Sessions scheduled per month, including next month.
          </p>
          <BarChart data={sessionMonths} tone="bg-navy" />
        </Card>
        <Card
          title="Attendance Overview"
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("attendance")}>
              Manage
            </Button>
          }
        >
          <BarList
            data={attendanceBySession}
            tone="bg-emerald"
            max={100}
            empty="No attendance has been marked yet."
          />
        </Card>
        <Card title="Most Popular Medical Topics">
          <BarList data={topics} />
        </Card>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card
          title="Recent Doctor Registrations"
          padded={false}
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("doctors")}>
              View all
            </Button>
          }
        >
          <ul>
            {recentDoctors.map((d) => (
              <li key={d.id}>
                <button
                  type="button"
                  onClick={() => navigate("doctors", { doctorId: d.id })}
                  className="flex w-full items-center gap-3 border-b border-border px-5 py-3 text-left last:border-0 hover:bg-muted/50"
                >
                  <Avatar name={d.name} src={d.avatar} size="sm" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-foreground">
                      {d.name}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {d.specialization} · {d.city}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {fmtDate(d.registrationDate)}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Card>
        <Card
          title="Upcoming Live Sessions"
          padded={false}
          action={
            <Button variant="ghost" size="sm" onClick={() => navigate("calendar")}>
              Calendar
            </Button>
          }
        >
          {upcoming.length ? (
            <ul>
              {upcoming.slice(0, 5).map((s) => (
                <li
                  key={s.id}
                  className="flex items-center gap-3 border-b border-border px-5 py-3 last:border-0"
                >
                  <Thumb src={s.thumbnail} alt="" className="h-11 w-14 shrink-0 rounded-lg" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-foreground">
                      {s.title}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {fmtDate(s.date)} · {fmtTime(s.startTime)} · {s.speaker}
                    </span>
                  </span>
                  <StatusBadge status={s.status} />
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState
              icon="calendar"
              title="No upcoming sessions"
              text="Create a session to see it here."
            />
          )}
        </Card>
        <Card title="Recent Admin Activities" padded={false}>
          <ul className="max-h-80 overflow-y-auto">
            {activities.slice(0, 8).map((a) => (
              <li key={a.id} className="flex gap-3 border-b border-border px-5 py-3 last:border-0">
                <Icon name="activity" size={16} className="mt-0.5 text-primary" />
                <span className="min-w-0 flex-1">
                  <span className="block text-sm text-foreground">{a.text}</span>
                  <span className="block text-xs text-muted-foreground">{timeAgo(a.time)}</span>
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
