// DEMO MODE — placeholder integration layer for Google Workspace / Google Meet.
// Nothing here talks to Google. Replace the bodies of these functions with real
// Google Workspace API calls (OAuth + Calendar/Meet API) when a backend exists;
// the UI only depends on the shapes returned here.

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const letters = (n) =>
  Array.from({ length: n }, () => "abcdefghijkmnopqrstuvwxyz"[Math.floor(Math.random() * 25)]).join("");

export async function connectGoogleAccount() {
  await wait(900);
  return { connected: true, account: "workspace@medielixir.com", connectedAt: new Date().toISOString() };
}

export async function disconnectGoogleAccount() {
  await wait(400);
  return { connected: false, account: "", connectedAt: "" };
}

// Returns a sample link in Google Meet's format. No real meeting is created.
export async function createMeetLink() {
  await wait(700);
  return `https://meet.google.com/${letters(3)}-${letters(4)}-${letters(3)}`;
}

// Returns a simulated attendance list for the given doctor ids.
export async function fetchMeetAttendance(doctorIds) {
  await wait(1100);
  return doctorIds.map((doctorId, i) => ({ doctorId, status: i % 5 === 3 ? "Absent" : "Present" }));
}
