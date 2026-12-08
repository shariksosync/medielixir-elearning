import { useMemo, useState } from "react";

import { useApp } from "../../context/AppContext.jsx";
import { downloadCSV } from "../../utils/csvExport.js";
import { SPECIALTIES, fmtDate, fmtDuration, lastMonths, pct, today } from "../../utils/helpers.js";
import { holdsSeat } from "../../utils/rules.js";
import { useLookups } from "../../utils/useLookups.js";
import DataTable from "../common/DataTable.jsx";
import {
  BarChart,
  BarList,
  Button,
  Card,
  PageHeader,
  Select,
  StatCard,
  StatusBadge,
  inputClass,
} from "../common/ui.jsx";

export default function Reports() {
  const {
    doctors,
    sessions,
    registrations,
    attendance,
    recordings,
    watched,
    materials,
    downloads,
    toast,
  } = useApp();
  const look = useLookups();

  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [specialty, setSpecialty] = useState("All");
  const [sessionId, setSessionId] = useState("All");
  const [doctorId, setDoctorId] = useState("All");

  const inRange = (iso) =>
    (!fromDate || (iso && iso >= fromDate)) && (!toDate || (iso && iso <= toDate));

  const filteredSessions = useMemo(
    () =>
      sessions.filter(
        (s) =>
          inRange(s.date) &&
          (specialty === "All" || s.specialty === specialty) &&
          (sessionId === "All" || s.id === sessionId),
      ),
    [sessions, fromDate, toDate, specialty, sessionId],
  );

  const filteredSessionIds = useMemo(
    () => new Set(filteredSessions.map((s) => s.id)),
    [filteredSessions],
  );

  const filteredDoctors = useMemo(
    () =>
      doctors.filter(
        (d) =>
          (specialty === "All" || d.specialization === specialty) &&
          (doctorId === "All" || d.id === doctorId),
      ),
    [doctors, specialty, doctorId],
  );

  const filteredDoctorIds = useMemo(
    () => new Set(filteredDoctors.map((d) => d.id)),
    [filteredDoctors],
  );

  const filteredRegs = useMemo(
    () =>
      registrations.filter((r) => {
        const doc = look.doctor[r.doctorId];
        const ses = look.session[r.sessionId];
        if (!doc || !ses) return false;
        if (!inRange(r.date)) return false;
        if (specialty !== "All" && ses.specialty !== specialty && doc.specialization !== specialty)
          return false;
        if (sessionId !== "All" && r.sessionId !== sessionId) return false;
        if (doctorId !== "All" && r.doctorId !== doctorId) return false;
        return true;
      }),
    [registrations, look, fromDate, toDate, specialty, sessionId, doctorId],
  );

  const filteredAttendance = useMemo(
    () =>
      attendance.filter((a) => {
        const ses = look.session[a.sessionId];
        const doc = look.doctor[a.doctorId];
        if (!ses || !doc) return false;
        if (!inRange(ses.date)) return false;
        if (specialty !== "All" && ses.specialty !== specialty && doc.specialization !== specialty)
          return false;
        if (sessionId !== "All" && a.sessionId !== sessionId) return false;
        if (doctorId !== "All" && a.doctorId !== doctorId) return false;
        return true;
      }),
    [attendance, look, fromDate, toDate, specialty, sessionId, doctorId],
  );

  const presentCount = filteredAttendance.filter((a) => a.status === "Present").length;
  const attendancePct = pct(presentCount, filteredAttendance.length);

  const months = lastMonths(6);
  const monthlyEnrollment = months.map((m) => ({
    label: m.label,
    value: filteredRegs.filter((r) => r.date.slice(0, 7) === m.key).length,
  }));

  const sessionParticipation = useMemo(
    () =>
      filteredSessions
        .map((s) => {
          const regs = filteredRegs.filter((r) => r.sessionId === s.id && holdsSeat(r)).length;
          const approved = filteredRegs.filter(
            (r) => r.sessionId === s.id && r.status === "Approved",
          ).length;
          const attRows = filteredAttendance.filter((a) => a.sessionId === s.id);
          const present = attRows.filter((a) => a.status === "Present").length;
          return {
            id: s.id,
            title: s.title,
            specialty: s.specialty,
            date: s.date,
            status: s.status,
            regs,
            approved,
            present,
            capacity: s.maxParticipants,
            rate: pct(present, attRows.length || approved),
          };
        })
        .sort((a, b) => b.date.localeCompare(a.date)),
    [filteredSessions, filteredRegs, filteredAttendance],
  );

  const topRecordings = useMemo(
    () =>
      recordings
        .filter(
          (v) =>
            (specialty === "All" || v.specialty === specialty) &&
            (sessionId === "All" || v.sessionId === sessionId),
        )
        .map((v) => {
          const extraViews = watched.filter(
            (w) =>
              w.recordingId === v.id &&
              inRange(w.date) &&
              (doctorId === "All" || w.doctorId === doctorId),
          ).length;
          const total =
            doctorId === "All" && !fromDate && !toDate ? v.views + extraViews : extraViews;
          return {
            label: v.title,
            value: total,
            display: `${total} views`,
            specialty: v.specialty,
          };
        })
        .sort((a, b) => b.value - a.value)
        .slice(0, 6),
    [recordings, watched, specialty, sessionId, doctorId, fromDate, toDate],
  );

  const topSpecialties = useMemo(() => {
    const counts = {};
    filteredRegs.forEach((r) => {
      const sp = look.session[r.sessionId]?.specialty;
      if (sp) counts[sp] = (counts[sp] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([label, value]) => ({ label, value, display: `${value} enrollments` }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  }, [filteredRegs, look]);

  const topResources = useMemo(
    () =>
      materials
        .filter((m) => {
          const ses = look.session[m.sessionId];
          if (sessionId !== "All" && m.sessionId !== sessionId) return false;
          if (specialty !== "All" && ses && ses.specialty !== specialty) return false;
          return true;
        })
        .map((m) => {
          const extra = downloads.filter(
            (d) =>
              d.materialId === m.id &&
              inRange(d.date) &&
              (doctorId === "All" || d.doctorId === doctorId),
          ).length;
          const total = doctorId === "All" && !fromDate && !toDate ? m.downloads + extra : extra;
          return { label: m.title, value: total, display: `${total} opens`, category: m.category };
        })
        .sort((a, b) => b.value - a.value)
        .slice(0, 6),
    [materials, downloads, look, sessionId, specialty, doctorId, fromDate, toDate],
  );

  const doctorEngagement = useMemo(
    () =>
      doctors
        .filter((d) => filteredDoctorIds.has(d.id))
        .map((d) => {
          const regs = filteredRegs.filter((r) => r.doctorId === d.id).length;
          const attended = filteredAttendance.filter(
            (a) => a.doctorId === d.id && a.status === "Present",
          );
          const watchedList = watched.filter((w) => w.doctorId === d.id && inRange(w.date));
          const dlCount = downloads.filter((dl) => dl.doctorId === d.id && inRange(dl.date)).length;
          const minutes =
            attended.reduce((sum, a) => sum + (look.session[a.sessionId]?.duration || 0), 0) +
            watchedList.reduce(
              (sum, w) => sum + (recordings.find((r) => r.id === w.recordingId)?.duration || 0),
              0,
            );
          return {
            id: d.id,
            name: d.name,
            specialization: d.specialization,
            city: d.city,
            regs,
            attended: attended.length,
            watched: watchedList.length,
            resources: dlCount,
            minutes,
            score: regs * 2 + attended.length * 4 + watchedList.length * 2 + dlCount,
          };
        })
        .sort((a, b) => b.score - a.score),
    [
      doctors,
      filteredDoctorIds,
      filteredRegs,
      filteredAttendance,
      watched,
      downloads,
      look,
      recordings,
      fromDate,
      toDate,
    ],
  );

  const resetFilters = () => {
    setFromDate("");
    setToDate("");
    setSpecialty("All");
    setSessionId("All");
    setDoctorId("All");
  };

  const exportSessionReport = () => {
    downloadCSV(
      `medielixir-session-report-${today()}.csv`,
      [
        { label: "Session Title", value: (s) => s.title },
        { label: "Specialty", value: (s) => s.specialty },
        { label: "Date", value: (s) => s.date },
        { label: "Status", value: (s) => s.status },
        { label: "Enrolled", value: (s) => s.regs },
        { label: "Approved", value: (s) => s.approved },
        { label: "Present", value: (s) => s.present },
        { label: "Capacity", value: (s) => s.capacity },
        { label: "Attendance %", value: (s) => `${s.rate}%` },
      ],
      sessionParticipation,
    );
    toast("Session participation report exported.", "info");
  };

  const exportEngagementReport = () => {
    downloadCSV(
      `medielixir-doctor-engagement-${today()}.csv`,
      [
        { label: "Doctor Name", value: (d) => d.name },
        { label: "Specialization", value: (d) => d.specialization },
        { label: "City", value: (d) => d.city },
        { label: "Registrations", value: (d) => d.regs },
        { label: "Sessions Attended", value: (d) => d.attended },
        { label: "Recordings Watched", value: (d) => d.watched },
        { label: "Resources Opened", value: (d) => d.resources },
        { label: "Learning Time", value: (d) => fmtDuration(d.minutes) },
        { label: "Engagement Score", value: (d) => d.score },
      ],
      doctorEngagement,
    );
    toast("Doctor engagement report exported.", "info");
  };

  const exportContentReport = () => {
    const rows = [
      ...topRecordings.map((r) => ({
        type: "Recording",
        title: r.label,
        group: r.specialty,
        count: r.value,
      })),
      ...topResources.map((m) => ({
        type: "Material",
        title: m.label,
        group: m.category,
        count: m.value,
      })),
    ];
    downloadCSV(
      `medielixir-content-usage-${today()}.csv`,
      [
        { label: "Content Type", value: (r) => r.type },
        { label: "Title", value: (r) => r.title },
        { label: "Category / Specialty", value: (r) => r.group },
        { label: "Views / Opens", value: (r) => r.count },
      ],
      rows,
    );
    toast("Content usage report exported.", "info");
  };

  const sessionCols = [
    {
      key: "title",
      label: "Session",
      sort: (s) => s.title,
      render: (s) => (
        <span className="block max-w-64 truncate font-semibold text-foreground">{s.title}</span>
      ),
    },
    { key: "specialty", label: "Specialty", sort: (s) => s.specialty },
    {
      key: "date",
      label: "Date",
      sort: (s) => s.date,
      render: (s) => <span className="whitespace-nowrap">{fmtDate(s.date)}</span>,
    },
    {
      key: "regs",
      label: "Enrolled",
      sort: (s) => s.regs,
      render: (s) => `${s.regs} / ${s.capacity}`,
    },
    { key: "present", label: "Attended", sort: (s) => s.present },
    {
      key: "rate",
      label: "Attendance %",
      sort: (s) => s.rate,
      render: (s) => <span className="font-bold text-navy">{s.rate}%</span>,
    },
    {
      key: "status",
      label: "Status",
      sort: (s) => s.status,
      render: (s) => <StatusBadge status={s.status} />,
    },
  ];

  const doctorCols = [
    {
      key: "name",
      label: "Doctor",
      sort: (d) => d.name,
      render: (d) => (
        <div>
          <p className="font-semibold text-foreground">{d.name}</p>
          <p className="text-xs text-muted-foreground">
            {d.specialization} · {d.city}
          </p>
        </div>
      ),
    },
    { key: "regs", label: "Registrations", sort: (d) => d.regs },
    { key: "attended", label: "Attended", sort: (d) => d.attended },
    { key: "watched", label: "Recordings", sort: (d) => d.watched },
    { key: "resources", label: "Resources", sort: (d) => d.resources },
    {
      key: "minutes",
      label: "Learning Time",
      sort: (d) => d.minutes,
      render: (d) => <span className="whitespace-nowrap">{fmtDuration(d.minutes)}</span>,
    },
    {
      key: "score",
      label: "Engagement",
      sort: (d) => d.score,
      render: (d) => <span className="font-bold text-primary">{d.score} pts</span>,
    },
  ];

  const hasFilters = Boolean(
    fromDate || toDate || specialty !== "All" || sessionId !== "All" || doctorId !== "All",
  );

  return (
    <div>
      <PageHeader
        title="Reports & Analytics"
        subtitle="Analyze enrollments, session participation, attendance rates and content engagement."
      >
        <Button variant="outline" icon="download" onClick={exportSessionReport}>
          Session CSV
        </Button>
        <Button variant="outline" icon="download" onClick={exportEngagementReport}>
          Engagement CSV
        </Button>
        <Button variant="outline" icon="download" onClick={exportContentReport}>
          Content CSV
        </Button>
      </PageHeader>

      <Card className="mb-6">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          <div>
            <label
              htmlFor="rep-from"
              className="mb-1 block text-xs font-semibold text-muted-foreground uppercase"
            >
              From Date
            </label>
            <input
              id="rep-from"
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="rep-to"
              className="mb-1 block text-xs font-semibold text-muted-foreground uppercase"
            >
              To Date
            </label>
            <input
              id="rep-to"
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="rep-spec"
              className="mb-1 block text-xs font-semibold text-muted-foreground uppercase"
            >
              Specialty
            </label>
            <Select
              label="Filter by specialty"
              value={specialty}
              onChange={setSpecialty}
              options={[{ value: "All", label: "All specialties" }, ...SPECIALTIES]}
            />
          </div>
          <div>
            <label
              htmlFor="rep-ses"
              className="mb-1 block text-xs font-semibold text-muted-foreground uppercase"
            >
              Session
            </label>
            <Select
              label="Filter by session"
              value={sessionId}
              onChange={setSessionId}
              options={[
                { value: "All", label: "All sessions" },
                ...sessions.map((s) => ({ value: s.id, label: s.title })),
              ]}
            />
          </div>
          <div>
            <label
              htmlFor="rep-doc"
              className="mb-1 block text-xs font-semibold text-muted-foreground uppercase"
            >
              Doctor
            </label>
            <Select
              label="Filter by doctor"
              value={doctorId}
              onChange={setDoctorId}
              options={[
                { value: "All", label: "All doctors" },
                ...doctors.map((d) => ({ value: d.id, label: d.name })),
              ]}
            />
          </div>
        </div>
        {hasFilters && (
          <div className="mt-3 flex justify-end">
            <Button variant="ghost" size="sm" icon="refresh" onClick={resetFilters}>
              Reset filters
            </Button>
          </div>
        )}
      </Card>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon="clipboard"
          label="Total Registrations"
          value={filteredRegs.length}
          hint={`${filteredRegs.filter((r) => r.status === "Approved").length} approved`}
        />
        <StatCard
          icon="users"
          label="Active Doctors"
          value={filteredDoctors.filter((d) => d.status === "Active").length}
          tone="navy"
          hint={`of ${filteredDoctors.length} matching`}
        />
        <StatCard
          icon="activity"
          label="Attendance Rate"
          value={`${attendancePct}%`}
          tone="emerald"
          hint={`${presentCount} present of ${filteredAttendance.length}`}
        />
        <StatCard
          icon="book"
          label="Resource & Video Opens"
          value={
            topRecordings.reduce((a, b) => a + b.value, 0) +
            topResources.reduce((a, b) => a + b.value, 0)
          }
          tone="warning"
          hint="Combined views & downloads"
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Monthly Enrollment">
          <p className="mb-4 text-sm text-muted-foreground">
            Session registrations recorded per month over the last 6 months.
          </p>
          <BarChart data={monthlyEnrollment} />
        </Card>
        <Card title="Most Popular Specialties">
          <BarList data={topSpecialties} empty="No registrations match the selected filters." />
        </Card>
        <Card title="Most Viewed Recordings">
          <BarList
            data={topRecordings}
            tone="bg-navy"
            empty="No recordings match the selected filters."
          />
        </Card>
        <Card title="Learning Resource Usage">
          <BarList
            data={topResources}
            tone="bg-emerald"
            empty="No materials match the selected filters."
          />
        </Card>
      </div>

      <Card
        title="Session Participation & Attendance"
        className="mt-6"
        padded={false}
        action={
          <Button variant="outline" size="sm" icon="download" onClick={exportSessionReport}>
            Export
          </Button>
        }
      >
        <DataTable
          columns={sessionCols}
          rows={sessionParticipation}
          pageSize={6}
          minWidth="min-w-[820px]"
          empty={{
            icon: "video",
            title: "No sessions match",
            text: "Adjust the date range or filters above.",
          }}
        />
      </Card>

      <Card
        title="Doctor Engagement Breakdown"
        className="mt-6"
        padded={false}
        action={
          <Button variant="outline" size="sm" icon="download" onClick={exportEngagementReport}>
            Export
          </Button>
        }
      >
        <DataTable
          columns={doctorCols}
          rows={doctorEngagement}
          pageSize={6}
          minWidth="min-w-[820px]"
          empty={{
            icon: "users",
            title: "No doctors match",
            text: "Adjust the specialty or doctor filter above.",
          }}
        />
      </Card>
    </div>
  );
}
