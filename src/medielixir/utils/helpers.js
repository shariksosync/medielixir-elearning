export const SPECIALTIES = [
  "Cardiology",
  "Neurology",
  "Oncology",
  "Dermatology",
  "Orthopedics",
  "Pediatrics",
  "General Medicine",
  "Gastroenterology",
  "Endocrinology",
  "Radiology",
];
export const SESSION_STATUSES = ["Draft", "Published", "Upcoming", "Live", "Completed", "Cancelled"];
export const REGISTRATION_STATUSES = ["Pending", "Approved", "Rejected", "Cancelled"];
export const MATERIAL_CATEGORIES = [
  "PDF Document",
  "Medical Guideline",
  "Presentation Slides",
  "Research Paper",
  "Study Notes",
  "Other Resource",
];
export const NOTIFICATION_TYPES = [
  "Upcoming Session Reminder",
  "Registration Confirmation",
  "Session Cancellation",
  "New Recording Available",
  "New Learning Material",
  "General Announcement",
];
export const AUDIENCES = ["All Doctors", "Registered Doctors", "Specific Specialization", "Selected Doctors"];
export const ACCESS_LEVELS = ["All Doctors", "Approved Registrants Only"];

export const pad = (n) => String(n).padStart(2, "0");
export const toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const today = () => toISO(new Date());
export const dayOffset = (n) => {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return toISO(d);
};
export const parseISO = (iso) => {
  const [y, m, d] = String(iso).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};
export const fmtDate = (iso) =>
  iso
    ? parseISO(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "—";
export const fmtTime = (t) => {
  if (!t) return "—";
  const [h, m] = t.split(":").map(Number);
  return `${h % 12 || 12}:${pad(m)} ${h >= 12 ? "PM" : "AM"}`;
};
export const sessionStart = (s) => new Date(`${s.date}T${s.startTime || "00:00"}:00`);
export const sessionEnd = (s) => new Date(`${s.date}T${s.endTime || s.startTime || "00:00"}:00`);
export const minutesBetween = (start, end) => {
  if (!start || !end) return 0;
  const [a, b] = start.split(":").map(Number);
  const [c, d] = end.split(":").map(Number);
  return Math.max(0, c * 60 + d - (a * 60 + b));
};
export const fmtDuration = (mins) => {
  const m = Number(mins) || 0;
  if (m < 60) return `${m} min`;
  return m % 60 ? `${Math.floor(m / 60)} hr ${m % 60} min` : `${m / 60} hr`;
};
export const initials = (name = "") =>
  name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join("");
export const uid = (prefix) =>
  `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export const matches = (q, ...vals) =>
  !q || vals.some((v) => String(v ?? "").toLowerCase().includes(q.trim().toLowerCase()));
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
export const fmtCountdown = (ms) => {
  if (ms <= 0) return "Starting now";
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (d > 0) return `${d}d ${h}h ${m}m`;
  return `${pad(h)}:${pad(m)}:${pad(s % 60)}`;
};
export const lastMonths = (n, ahead = 0) => {
  const out = [];
  const d = new Date();
  d.setDate(1);
  for (let i = n - 1; i >= -ahead; i--) {
    const x = new Date(d.getFullYear(), d.getMonth() - i, 1);
    out.push({
      key: `${x.getFullYear()}-${pad(x.getMonth() + 1)}`,
      label: x.toLocaleDateString("en-IN", { month: "short" }),
    });
  }
  return out;
};
export const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      return true;
    } catch {
      return false;
    }
  }
};
export const timeAgo = (iso) => {
  const mins = Math.round((Date.now() - new Date(iso).getTime()) / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  if (mins < 1440) return `${Math.floor(mins / 60)} hr ago`;
  return `${Math.floor(mins / 1440)} d ago`;
};
