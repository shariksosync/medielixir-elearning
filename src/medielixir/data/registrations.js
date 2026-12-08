import { dayOffset } from "../utils/helpers.js";

const R = (n, doctorId, sessionId, offset, status) => ({ id: `r${n}`, doctorId, sessionId, date: dayOffset(offset), status });

export const buildRegistrations = () => [
  R(1, "d1", "s1", -8, "Approved"), R(2, "d11", "s1", -7, "Approved"), R(3, "d8", "s1", -6, "Approved"), R(4, "d12", "s1", -3, "Pending"),
  R(5, "d1", "s2", -5, "Approved"), R(6, "d2", "s2", -5, "Approved"), R(7, "d8", "s2", -2, "Pending"),
  R(8, "d1", "s3", -1, "Pending"), R(9, "d6", "s3", -4, "Approved"), R(10, "d10", "s3", -2, "Rejected"),
  R(11, "d7", "s4", -3, "Approved"), R(12, "d12", "s4", -1, "Pending"), R(13, "d9", "s5", -2, "Approved"),
  R(14, "d1", "s6", -14, "Approved"), R(15, "d3", "s6", -13, "Approved"), R(16, "d12", "s6", -9, "Approved"), R(17, "d8", "s6", -10, "Cancelled"),
  R(18, "d1", "s7", -24, "Approved"), R(19, "d11", "s7", -22, "Approved"), R(20, "d8", "s7", -20, "Approved"), R(21, "d2", "s7", -19, "Approved"),
  R(22, "d7", "s8", -35, "Approved"), R(23, "d12", "s8", -33, "Approved"), R(24, "d10", "s8", -30, "Approved"),
];

const A = (n, sessionId, doctorId, status, source = "Manual") => ({ id: `a${n}`, sessionId, doctorId, status, source });

export const buildAttendance = () => [
  A(1, "s6", "d1", "Present"), A(2, "s6", "d3", "Present"), A(3, "s6", "d12", "Absent"),
  A(4, "s7", "d1", "Present"), A(5, "s7", "d11", "Present"), A(6, "s7", "d8", "Absent"), A(7, "s7", "d2", "Present"),
  A(8, "s8", "d7", "Present"), A(9, "s8", "d12", "Present"), A(10, "s8", "d10", "Present"),
];
