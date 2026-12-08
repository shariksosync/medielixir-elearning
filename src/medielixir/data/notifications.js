import { dayOffset } from "../utils/helpers.js";

const N = (n, title, message, type, audience, offset, status, extra = {}) => ({
  id: `n${n}`, title, message, type, audience, specialty: "", doctorIds: [], date: dayOffset(offset), status, readBy: [], ...extra,
});

export const buildNotifications = () => [
  N(1, "ACS Management Update is live now", "The session with Dr. Rajesh Kulkarni has started. Open Live Classes to join.", "Upcoming Session Reminder", "Registered Doctors", 0, "Sent"),
  N(2, "Stroke session starts in 2 days", "Acute Ischaemic Stroke: The First 60 Minutes begins at 6:30 PM. Add it to your calendar from My Registrations.", "Upcoming Session Reminder", "Registered Doctors", -1, "Sent"),
  N(3, "New recording: Paediatric Sepsis", "The recording of the First Hour Bundle class is now in the Recorded Sessions library.", "New Recording Available", "All Doctors", -4, "Sent", { readBy: ["d1"] }),
  N(4, "ACS Management Pathway 2026 added", "A new clinical pathway is available under Learning Materials.", "New Learning Material", "All Doctors", -3, "Sent"),
  N(5, "Psoriasis session cancelled", "Biologics and Small Molecules Compared has been cancelled. A new date will be announced soon.", "Session Cancellation", "All Doctors", -2, "Sent"),
  N(6, "Your registration is confirmed", "You are confirmed for Acute Coronary Syndrome: 2026 Management Update.", "Registration Confirmation", "Selected Doctors", -8, "Sent", { doctorIds: ["d1", "d11", "d8"], readBy: ["d1"] }),
  N(7, "Cardiology case series opens next month", "A four-part series on structural heart disease is being planned for cardiologists.", "General Announcement", "Specific Specialization", -6, "Sent", { specialty: "Cardiology" }),
  N(8, "Welcome to Medielixir", "Explore live sessions, watch recordings and download resources prepared by leading clinicians.", "General Announcement", "All Doctors", -30, "Sent", { readBy: ["d1"] }),
  N(9, "HFpEF recording and algorithm available", "Watch the recording and download the diagnostic algorithm from the library.", "New Recording Available", "All Doctors", -14, "Sent", { readBy: ["d1"] }),
  N(10, "Diabetes therapy session reminder", "Draft reminder for the Type 2 Diabetes session next week.", "Upcoming Session Reminder", "Registered Doctors", 0, "Draft"),
];
