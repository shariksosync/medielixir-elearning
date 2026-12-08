export const buildContent = () => ({
  welcomeBanner: "Continuing medical education, built around your clinic hours",
  heading: "Learn from India's leading clinicians",
  description: "Join live classes, revisit recorded sessions and keep practice-ready guidelines within reach — all in one place.",
  announcementEnabled: true,
  announcement: "New this month: a four-part Cardiology case series. Registrations open soon.",
  contactEmail: "support@medielixir.com",
  contactPhone: "9876543210",
  contactAddress: "Mumbai, Maharashtra, India",
  footer: "© 2026 Medielixir. Medical education for doctors and healthcare professionals.",
});

export const buildSettings = () => ({
  businessName: "Medielixir",
  ownerName: "Ramprasad Krishnaraj Bhat",
  businessEmail: "support@medielixir.com",
  businessPhone: "9876543210",
  businessLocation: "Mumbai, Maharashtra, India",
  brandTagline: "Medical education for doctors",
  brandPrimary: "#087F8C",
  brandSecondary: "#16324F",
  brandAccent: "#19A974",
  adminName: "Ramprasad Krishnaraj Bhat",
  adminEmail: "admin@medielixir.com",
  adminRole: "Platform Administrator",
  defaultDuration: 60,
  defaultMaxParticipants: 100,
  timezone: "Asia/Kolkata (IST)",
  autoApprove: false,
  allowCancellation: true,
  deadlineDays: 1,
  notifyNewRegistration: true,
  notifySessionReminder: true,
  notifyNewRecording: true,
  notifyWeeklyDigest: false,
});

export const buildMeet = () => ({ connected: false, account: "", connectedAt: "", lastLink: "" });

export const buildActivities = () => {
  const ago = (mins) => new Date(Date.now() - mins * 60000).toISOString();
  return [
    { id: "act1", text: "Started the live session “Acute Coronary Syndrome: 2026 Management Update”", time: ago(20) },
    { id: "act2", text: "Approved registration of Dr. Sandeep Iyer for the Immunotherapy session", time: ago(190) },
    { id: "act3", text: "Published the learning material “ACS Update – Lecture Slides”", time: ago(1500) },
    { id: "act4", text: "Sent the notification “Psoriasis session cancelled”", time: ago(2900) },
    { id: "act5", text: "Added the recording “Paediatric Sepsis: The First Hour Bundle”", time: ago(5800) },
  ];
};
