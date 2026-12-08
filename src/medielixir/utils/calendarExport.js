import { downloadFile } from "./csvExport.js";
import { pad, sessionEnd, sessionStart } from "./helpers.js";

const stamp = (d) =>
  `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
const clean = (s = "") => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");

export const buildICS = (session) =>
  [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Medielixir//LMS//EN",
    "BEGIN:VEVENT",
    `UID:${session.id}@medielixir.com`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(sessionStart(session))}`,
    `DTEND:${stamp(sessionEnd(session))}`,
    `SUMMARY:${clean(session.title)}`,
    `DESCRIPTION:${clean(`${session.description || ""}\nSpeaker: ${session.speaker}${session.meetUrl ? `\nJoin: ${session.meetUrl}` : ""}`)}`,
    session.meetUrl ? `LOCATION:${clean(session.meetUrl)}` : "LOCATION:Online",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

export const downloadICS = (session) =>
  downloadFile(
    `${session.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.ics`,
    buildICS(session),
    "text/calendar;charset=utf-8",
  );
