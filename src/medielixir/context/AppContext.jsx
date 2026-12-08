import { createContext, useCallback, useContext, useMemo, useState } from "react";

import { buildActivities, buildContent, buildMeet, buildSettings } from "../data/content.js";
import { buildDoctors } from "../data/doctors.js";
import { buildEducators } from "../data/educators.js";
import { buildDownloads, buildMaterials } from "../data/materials.js";
import { buildNotifications } from "../data/notifications.js";
import { buildRecordings, buildWatched } from "../data/recordings.js";
import { buildAttendance, buildRegistrations } from "../data/registrations.js";
import { buildSessions } from "../data/sessions.js";
import { today, uid } from "../utils/helpers.js";
import { canRegister, findRegistration } from "../utils/rules.js";

export const DEMO_CREDENTIALS = {
  admin: { email: "admin@medielixir.com", password: "Admin@123" },
  doctor: { email: "doctor@medielixir.com", password: "Doctor@123" },
};

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [nav, setNav] = useState({ view: "dashboard", params: {} });

  const [doctors, setDoctors] = useState(buildDoctors);
  const [sessions, setSessions] = useState(buildSessions);
  const [registrations, setRegistrations] = useState(buildRegistrations);
  const [attendance, setAttendance] = useState(buildAttendance);
  const [recordings, setRecordings] = useState(buildRecordings);
  const [watched, setWatched] = useState(buildWatched);
  const [materials, setMaterials] = useState(buildMaterials);
  const [downloads, setDownloads] = useState(buildDownloads);
  const [educators, setEducators] = useState(buildEducators);
  const [notifications, setNotifications] = useState(buildNotifications);
  const [content, setContent] = useState(buildContent);
  const [settings, setSettings] = useState(buildSettings);
  const [meet, setMeet] = useState(buildMeet);
  const [activities, setActivities] = useState(buildActivities);
  const [studyNotes, setStudyNotes] = useState({});

  const [toasts, setToasts] = useState([]);
  const [confirmState, setConfirmState] = useState(null);

  const toast = useCallback((message, type = "success") => {
    const id = uid("t");
    setToasts((t) => [...t, { id, message, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);
  const dismissToast = useCallback((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
  const confirm = useCallback((opts) => setConfirmState(opts), []);
  const log = useCallback(
    (text) =>
      setActivities((a) =>
        [{ id: uid("act"), text, time: new Date().toISOString() }, ...a].slice(0, 40),
      ),
    [],
  );

  const navigate = useCallback((view, params = {}) => {
    setNav({ view, params });
    window.scrollTo({ top: 0 });
  }, []);

  const setters = useMemo(
    () => ({
      doctors: setDoctors,
      sessions: setSessions,
      registrations: setRegistrations,
      recordings: setRecordings,
      materials: setMaterials,
      educators: setEducators,
      notifications: setNotifications,
    }),
    [],
  );

  // Generic create/update: an item without an id is created.
  const save = useCallback(
    (collection, item, prefix) => {
      const isNew = !item.id;
      const record = isNew ? { ...item, id: uid(prefix) } : item;
      setters[collection]((list) =>
        isNew ? [record, ...list] : list.map((x) => (x.id === record.id ? { ...x, ...record } : x)),
      );
      return record;
    },
    [setters],
  );
  const patch = useCallback(
    (collection, id, changes) =>
      setters[collection]((list) => list.map((x) => (x.id === id ? { ...x, ...changes } : x))),
    [setters],
  );
  const remove = useCallback(
    (collection, id) => {
      setters[collection]((list) => list.filter((x) => x.id !== id));
      if (collection === "doctors") {
        setRegistrations((l) => l.filter((r) => r.doctorId !== id));
        setAttendance((l) => l.filter((a) => a.doctorId !== id));
        setWatched((l) => l.filter((w) => w.doctorId !== id));
        setDownloads((l) => l.filter((d) => d.doctorId !== id));
      }
      if (collection === "sessions") {
        setRegistrations((l) => l.filter((r) => r.sessionId !== id));
        setAttendance((l) => l.filter((a) => a.sessionId !== id));
        setRecordings((l) => l.map((v) => (v.sessionId === id ? { ...v, sessionId: "" } : v)));
        setMaterials((l) => l.map((m) => (m.sessionId === id ? { ...m, sessionId: "" } : m)));
      }
    },
    [setters],
  );

  const login = useCallback(
    (email, password, role) => {
      const e = email.trim().toLowerCase();
      if (role === "admin") {
        if (e === DEMO_CREDENTIALS.admin.email && password === DEMO_CREDENTIALS.admin.password) {
          setUser({ role: "admin" });
          setNav({ view: "dashboard", params: {} });
          return { ok: true };
        }
        return { ok: false, error: "Incorrect admin email or password." };
      }
      const doctor = doctors.find((d) => d.email.toLowerCase() === e);
      if (!doctor || password !== DEMO_CREDENTIALS.doctor.password)
        return { ok: false, error: "Incorrect doctor email or password." };
      if (doctor.status !== "Active")
        return {
          ok: false,
          error: "This account is deactivated. Please contact Medielixir support.",
        };
      setUser({ role: "doctor", doctorId: doctor.id });
      setNav({ view: "dashboard", params: {} });
      return { ok: true };
    },
    [doctors],
  );
  const logout = useCallback(() => {
    setUser(null);
    setNav({ view: "dashboard", params: {} });
  }, []);

  const registerForSession = useCallback(
    (doctorId, sessionId) => {
      const session = sessions.find((s) => s.id === sessionId);
      if (!session) return { ok: false, reason: "Session not found." };
      const check = canRegister(session, registrations, doctorId);
      if (!check.ok) return check;
      const status = settings.autoApprove ? "Approved" : "Pending";
      const existing = findRegistration(registrations, doctorId, sessionId);
      if (existing) {
        setRegistrations((l) =>
          l.map((r) => (r.id === existing.id ? { ...r, status, date: today() } : r)),
        );
      } else {
        setRegistrations((l) => [
          { id: uid("r"), doctorId, sessionId, date: today(), status },
          ...l,
        ]);
      }
      return { ok: true, status };
    },
    [sessions, registrations, settings.autoApprove],
  );
  const setRegistrationStatus = useCallback((ids, status) => {
    const set = new Set([].concat(ids));
    setRegistrations((l) => l.map((r) => (set.has(r.id) ? { ...r, status } : r)));
  }, []);

  const markAttendance = useCallback((sessionId, doctorId, status, source = "Manual") => {
    setAttendance((l) => {
      const existing = l.find((a) => a.sessionId === sessionId && a.doctorId === doctorId);
      if (existing) return l.map((a) => (a === existing ? { ...a, status, source } : a));
      return [...l, { id: uid("a"), sessionId, doctorId, status, source }];
    });
  }, []);

  const markWatched = useCallback((doctorId, recordingId) => {
    setWatched((l) =>
      l.some((w) => w.doctorId === doctorId && w.recordingId === recordingId)
        ? l
        : [...l, { id: uid("w"), doctorId, recordingId, date: today() }],
    );
  }, []);
  const markDownloaded = useCallback((doctorId, materialId) => {
    setDownloads((l) =>
      l.some((d) => d.doctorId === doctorId && d.materialId === materialId)
        ? l
        : [...l, { id: uid("x"), doctorId, materialId, date: today() }],
    );
  }, []);
  const markNotificationRead = useCallback((ids, doctorId) => {
    const set = new Set([].concat(ids));
    setNotifications((l) =>
      l.map((n) =>
        set.has(n.id) && !n.readBy.includes(doctorId)
          ? { ...n, readBy: [...n.readBy, doctorId] }
          : n,
      ),
    );
  }, []);
  const saveStudyNote = useCallback((doctorId, recordingId, text) => {
    setStudyNotes((prev) => ({ ...prev, [`${doctorId}:${recordingId}`]: text }));
  }, []);

  const currentDoctor =
    user?.role === "doctor" ? doctors.find((d) => d.id === user.doctorId) : null;

  const value = {
    user,
    currentDoctor,
    login,
    logout,
    view: nav.view,
    params: nav.params,
    navigate,
    doctors,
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
    settings,
    meet,
    activities,
    studyNotes,
    setContent,
    setSettings,
    setMeet,
    save,
    patch,
    remove,
    log,
    registerForSession,
    setRegistrationStatus,
    markAttendance,
    markWatched,
    markDownloaded,
    markNotificationRead,
    saveStudyNote,
    toast,
    toasts,
    dismissToast,
    confirm,
    confirmState,
    setConfirmState,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
