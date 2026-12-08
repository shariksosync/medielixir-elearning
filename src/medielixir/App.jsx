import Attendance from "./components/admin/Attendance.jsx";
import Calendar from "./components/admin/Calendar.jsx";
import ContentManagement from "./components/admin/ContentManagement.jsx";
import Doctors from "./components/admin/Doctors.jsx";
import Educators from "./components/admin/Educators.jsx";
import Materials from "./components/admin/Materials.jsx";
import Meet from "./components/admin/Meet.jsx";
import Notifications from "./components/admin/Notifications.jsx";
import Overview from "./components/admin/Overview.jsx";
import Recordings from "./components/admin/Recordings.jsx";
import Registrations from "./components/admin/Registrations.jsx";
import Reports from "./components/admin/Reports.jsx";
import Sessions from "./components/admin/Sessions.jsx";
import Settings from "./components/admin/Settings.jsx";
import Login from "./components/common/Login.jsx";
import { ConfirmDialog, ProgressRing, Toasts } from "./components/common/ui.jsx";
import DoctorDashboard from "./components/doctor/DoctorDashboard.jsx";
import DoctorMaterials from "./components/doctor/DoctorMaterials.jsx";
import DoctorNotifications from "./components/doctor/DoctorNotifications.jsx";
import DoctorProfilePage from "./components/doctor/DoctorProfilePage.jsx";
import ExploreSessions from "./components/doctor/ExploreSessions.jsx";
import LiveClasses from "./components/doctor/LiveClasses.jsx";
import MyRegistrations from "./components/doctor/MyRegistrations.jsx";
import RecordedSessions from "./components/doctor/RecordedSessions.jsx";
import Shell from "./components/layout/Shell.jsx";
import { AppProvider, useApp } from "./context/AppContext.jsx";
import { fmtDate } from "./utils/helpers.js";
import { doctorLearningStats, notificationVisibleTo } from "./utils/rules.js";

const ADMIN_NAV = [
  { id: "dashboard", label: "Dashboard", icon: "grid" },
  { id: "sessions", label: "Live Sessions", icon: "video" },
  { id: "meet", label: "Google Meet (Demo)", icon: "link" },
  { id: "calendar", label: "Session Calendar", icon: "calendar" },
  { id: "doctors", label: "Doctor Management", icon: "users" },
  { id: "registrations", label: "Registrations", icon: "clipboard" },
  { id: "attendance", label: "Attendance Management", icon: "checkCircle" },
  { id: "recordings", label: "Recorded Sessions", icon: "playCircle" },
  { id: "materials", label: "Learning Materials", icon: "book" },
  { id: "educators", label: "Educator Management", icon: "award" },
  { id: "notifications", label: "Notifications", icon: "bell" },
  { id: "reports", label: "Reports & Analytics", icon: "chart" },
  { id: "content", label: "Website / Content", icon: "globe" },
  { id: "settings", label: "Settings", icon: "settings" },
  { id: "logout", label: "Logout", icon: "logout" },
];
const ADMIN_VIEWS = {
  dashboard: Overview,
  sessions: Sessions,
  meet: Meet,
  calendar: Calendar,
  doctors: Doctors,
  registrations: Registrations,
  attendance: Attendance,
  recordings: Recordings,
  materials: Materials,
  educators: Educators,
  notifications: Notifications,
  reports: Reports,
  content: ContentManagement,
  settings: Settings,
};

const DOCTOR_NAV = [
  { id: "dashboard", label: "Dashboard", icon: "grid", group: "Learn" },
  { id: "explore", label: "Explore Sessions", icon: "compass", group: "Learn" },
  { id: "registrations", label: "My Registrations", icon: "clipboard", group: "Classroom" },
  { id: "live", label: "Live Classes", icon: "video", group: "Classroom" },
  { id: "recordings", label: "Recorded Sessions", icon: "playCircle", group: "Library" },
  { id: "materials", label: "Learning Materials", icon: "book", group: "Library" },
  { id: "notifications", label: "Notifications", icon: "bell", group: "Account" },
  { id: "profile", label: "My Profile", icon: "user", group: "Account" },
  { id: "logout", label: "Logout", icon: "logout", group: "Account" },
];
const DOCTOR_VIEWS = {
  dashboard: DoctorDashboard,
  explore: ExploreSessions,
  registrations: MyRegistrations,
  live: LiveClasses,
  recordings: RecordedSessions,
  materials: DoctorMaterials,
  notifications: DoctorNotifications,
  profile: DoctorProfilePage,
};

function AdminArea() {
  const { view, params, navigate, registrations, doctors, sessions, settings } = useApp();
  const View = ADMIN_VIEWS[view] || Overview;
  const pending = registrations.filter((r) => r.status === "Pending");
  const searchIndex = [
    ...sessions.map((s) => ({ label: s.title, sub: "Session", view: "sessions" })),
    ...doctors.map((d) => ({
      label: d.name,
      sub: "Doctor",
      view: "doctors",
      params: { doctorId: d.id },
    })),
  ];
  return (
    <Shell
      variant="admin"
      nav={ADMIN_NAV.map((n) => (n.id === "registrations" ? { ...n, badge: pending.length } : n))}
      portalLabel="Admin Panel"
      profile={{ name: settings.adminName, sub: settings.adminRole }}
      profileMenu={[
        { label: "Dashboard", icon: "grid", view: "dashboard" },
        { label: "Reports & Analytics", icon: "chart", view: "reports" },
        { label: "Settings", icon: "settings", view: "settings" },
      ]}
      searchIndex={searchIndex}
      searchPlaceholder="Search sessions and doctors"
      bell={{
        count: pending.length,
        title: "Pending registrations",
        items: pending.slice(0, 6).map((r) => ({
          title: doctors.find((d) => d.id === r.doctorId)?.name || "Doctor",
          sub: sessions.find((s) => s.id === r.sessionId)?.title || "",
          onClick: () => navigate("registrations"),
        })),
        footer: { label: "Review registrations", onClick: () => navigate("registrations") },
      }}
    >
      <View key={`${view}${JSON.stringify(params)}`} />
    </Shell>
  );
}

function DoctorArea() {
  const {
    currentDoctor,
    view,
    params,
    navigate,
    sessions,
    recordings,
    materials,
    registrations,
    attendance,
    watched,
    downloads,
    notifications,
    content,
    markNotificationRead,
  } = useApp();
  const View = DOCTOR_VIEWS[view] || DoctorDashboard;
  const visibleNotifs = notifications
    .filter((n) => notificationVisibleTo(n, currentDoctor, registrations))
    .sort((a, b) => b.date.localeCompare(a.date));
  const unreadNotifs = visibleNotifs.filter((n) => !n.readBy.includes(currentDoctor?.id));

  const stats = currentDoctor
    ? doctorLearningStats(currentDoctor.id, {
        sessions,
        registrations,
        attendance,
        recordings,
        watched,
        downloads,
      })
    : { hoursLearned: 0, attended: [], myWatched: [] };

  const searchIndex = [
    ...sessions
      .filter((s) => s.status !== "Draft")
      .map((s) => ({
        label: s.title,
        sub: `Course · ${s.specialty}`,
        view: "explore",
        params: { q: s.title },
      })),
    ...recordings
      .filter((r) => r.status === "Published")
      .map((r) => ({
        label: r.title,
        sub: `Lecture · ${r.specialty}`,
        view: "recordings",
        params: { watchId: r.id },
      })),
    ...materials
      .filter((m) => m.status === "Published")
      .map((m) => ({ label: m.title, sub: m.category, view: "materials" })),
  ];

  const sidebarWidget = (
    <button
      type="button"
      onClick={() => navigate("profile")}
      className="flex w-full items-center gap-3 rounded-2xl border border-border bg-background/80 p-3 text-left transition-colors hover:border-primary/40"
    >
      <ProgressRing
        value={stats.hoursLearned}
        max={10}
        size={46}
        stroke={4}
        centerText={`${stats.hoursLearned}h`}
      />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-extrabold text-navy">CME Goal</p>
        <p className="truncate text-[11px] text-muted-foreground">
          {stats.hoursLearned} / 10 hrs · {stats.attended.length} attended
        </p>
      </div>
    </button>
  );

  const footer = (
    <footer className="border-t border-border bg-card/80 px-4 py-4 text-xs text-muted-foreground sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <p>{content.footer}</p>
        <p>
          {content.contactAddress} · {content.contactEmail} · {content.contactPhone}
        </p>
      </div>
    </footer>
  );

  return (
    <Shell
      variant="academy"
      nav={DOCTOR_NAV.map((n) =>
        n.id === "notifications" ? { ...n, badge: unreadNotifs.length } : n,
      )}
      portalLabel="Medical Academy"
      sidebarWidget={sidebarWidget}
      profile={{
        name: currentDoctor?.name || "Doctor",
        sub: currentDoctor?.specialization || "Member",
        image: currentDoctor?.avatar,
      }}
      profileMenu={[
        { label: "Dashboard", icon: "grid", view: "dashboard" },
        { label: "My Registrations", icon: "clipboard", view: "registrations" },
        { label: "My Profile", icon: "user", view: "profile" },
      ]}
      searchIndex={searchIndex}
      searchPlaceholder="Search courses, lectures or clinical guides"
      bell={{
        count: unreadNotifs.length,
        title: "Notifications",
        items: visibleNotifs.slice(0, 6).map((n) => ({
          title: n.title,
          sub: `${n.type} · ${fmtDate(n.date)}`,
          onClick: () => {
            if (currentDoctor && !n.readBy.includes(currentDoctor.id)) {
              markNotificationRead(n.id, currentDoctor.id);
            }
            navigate("notifications");
          },
        })),
        footer: { label: "View all notifications", onClick: () => navigate("notifications") },
      }}
      footer={footer}
    >
      <View key={`${view}${JSON.stringify(params)}`} />
    </Shell>
  );
}

function Root() {
  const { user, toasts, dismissToast, confirmState, setConfirmState } = useApp();
  return (
    <>
      {!user ? <Login /> : user.role === "admin" ? <AdminArea /> : <DoctorArea />}
      <ConfirmDialog state={confirmState} onClose={() => setConfirmState(null)} />
      <Toasts toasts={toasts} onDismiss={dismissToast} />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Root />
    </AppProvider>
  );
}
