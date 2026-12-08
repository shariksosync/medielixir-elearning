import { today } from "./helpers.js";

// A registration holds a seat while it is Pending or Approved.
export const holdsSeat = (r) => r.status === "Pending" || r.status === "Approved";

export const seatsLeft = (session, registrations) =>
  Math.max(
    0,
    Number(session.maxParticipants || 0) -
      registrations.filter((r) => r.sessionId === session.id && holdsSeat(r)).length,
  );

export const findRegistration = (registrations, doctorId, sessionId) =>
  registrations.find((r) => r.doctorId === doctorId && r.sessionId === sessionId);

// Returns { ok: true } or { ok: false, reason } for a doctor trying to register.
export const canRegister = (session, registrations, doctorId, now = today()) => {
  const existing = findRegistration(registrations, doctorId, session.id);
  if (existing && existing.status !== "Cancelled")
    return { ok: false, reason: "You are already registered for this session." };
  if (!["Published", "Upcoming", "Live"].includes(session.status))
    return { ok: false, reason: "Registration is closed for this session." };
  if (session.registrationDeadline && session.registrationDeadline < now)
    return { ok: false, reason: "The registration deadline has passed." };
  if (seatsLeft(session, registrations) <= 0) return { ok: false, reason: "This session is full." };
  return { ok: true };
};

export const notificationVisibleTo = (n, doctor, registrations) => {
  if (n.status !== "Sent" || !doctor) return false;
  if (n.audience === "All Doctors") return true;
  if (n.audience === "Registered Doctors")
    return registrations.some((r) => r.doctorId === doctor.id && holdsSeat(r));
  if (n.audience === "Specific Specialization") return n.specialty === doctor.specialization;
  if (n.audience === "Selected Doctors") return (n.doctorIds || []).includes(doctor.id);
  return false;
};

/** Checks whether a doctor can access a recording or material based on registration approval. */
export const hasSessionAccess = (item, registrations, doctorId) => {
  if (item.access !== "Approved Registrants Only" || !item.sessionId) return true;
  return findRegistration(registrations, doctorId, item.sessionId)?.status === "Approved";
};

/** Computes consistent learning progress metrics for a doctor across portals and sidebar widgets. */
export const doctorLearningStats = (
  doctorId,
  { sessions, registrations, attendance, recordings, watched, downloads },
) => {
  const sessionMap = Object.fromEntries(sessions.map((s) => [s.id, s]));
  const myRegs = registrations.filter((r) => r.doctorId === doctorId);
  const activeRegs = myRegs.filter((r) => holdsSeat(r));
  const attended = attendance.filter((a) => a.doctorId === doctorId && a.status === "Present");
  const myWatched = watched.filter((w) => w.doctorId === doctorId);
  const myDownloads = downloads.filter((d) => d.doctorId === doctorId);
  const totalMinutes =
    attended.reduce((sum, a) => sum + (sessionMap[a.sessionId]?.duration || 0), 0) +
    myWatched.reduce(
      (sum, w) => sum + (recordings.find((v) => v.id === w.recordingId)?.duration || 0),
      0,
    );
  const hoursLearned = Number((totalMinutes / 60).toFixed(1));
  return {
    myRegs,
    activeRegs,
    attended,
    myWatched,
    myDownloads,
    totalMinutes,
    hoursLearned,
  };
};
