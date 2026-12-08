import { n as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DD99AVlS.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var buildContent = () => ({
	welcomeBanner: "Continuing medical education, built around your clinic hours",
	heading: "Learn from India's leading clinicians",
	description: "Join live classes, revisit recorded sessions and keep practice-ready guidelines within reach — all in one place.",
	announcementEnabled: true,
	announcement: "New this month: a four-part Cardiology case series. Registrations open soon.",
	contactEmail: "support@medielixir.com",
	contactPhone: "9876543210",
	contactAddress: "Mumbai, Maharashtra, India",
	footer: "© 2026 Medielixir. Medical education for doctors and healthcare professionals."
});
var buildSettings = () => ({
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
	notifyWeeklyDigest: false
});
var buildMeet = () => ({
	connected: false,
	account: "",
	connectedAt: "",
	lastLink: ""
});
var buildActivities = () => {
	const ago = (mins) => (/* @__PURE__ */ new Date(Date.now() - mins * 6e4)).toISOString();
	return [
		{
			id: "act1",
			text: "Started the live session “Acute Coronary Syndrome: 2026 Management Update”",
			time: ago(20)
		},
		{
			id: "act2",
			text: "Approved registration of Dr. Sandeep Iyer for the Immunotherapy session",
			time: ago(190)
		},
		{
			id: "act3",
			text: "Published the learning material “ACS Update – Lecture Slides”",
			time: ago(1500)
		},
		{
			id: "act4",
			text: "Sent the notification “Psoriasis session cancelled”",
			time: ago(2900)
		},
		{
			id: "act5",
			text: "Added the recording “Paediatric Sepsis: The First Hour Bundle”",
			time: ago(5800)
		}
	];
};
var SPECIALTIES = [
	"Cardiology",
	"Neurology",
	"Oncology",
	"Dermatology",
	"Orthopedics",
	"Pediatrics",
	"General Medicine",
	"Gastroenterology",
	"Endocrinology",
	"Radiology"
];
var SESSION_STATUSES = [
	"Draft",
	"Published",
	"Upcoming",
	"Live",
	"Completed",
	"Cancelled"
];
var REGISTRATION_STATUSES = [
	"Pending",
	"Approved",
	"Rejected",
	"Cancelled"
];
var MATERIAL_CATEGORIES = [
	"PDF Document",
	"Medical Guideline",
	"Presentation Slides",
	"Research Paper",
	"Study Notes",
	"Other Resource"
];
var NOTIFICATION_TYPES = [
	"Upcoming Session Reminder",
	"Registration Confirmation",
	"Session Cancellation",
	"New Recording Available",
	"New Learning Material",
	"General Announcement"
];
var AUDIENCES = [
	"All Doctors",
	"Registered Doctors",
	"Specific Specialization",
	"Selected Doctors"
];
var ACCESS_LEVELS = ["All Doctors", "Approved Registrants Only"];
var pad = (n) => String(n).padStart(2, "0");
var toISO = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
var today = () => toISO(/* @__PURE__ */ new Date());
var dayOffset = (n) => {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() + n);
	return toISO(d);
};
var parseISO = (iso) => {
	const [y, m, d] = String(iso).split("-").map(Number);
	return new Date(y, (m || 1) - 1, d || 1);
};
var fmtDate = (iso) => iso ? parseISO(iso).toLocaleDateString("en-IN", {
	day: "numeric",
	month: "short",
	year: "numeric"
}) : "—";
var fmtTime = (t) => {
	if (!t) return "—";
	const [h, m] = t.split(":").map(Number);
	return `${h % 12 || 12}:${pad(m)} ${h >= 12 ? "PM" : "AM"}`;
};
var sessionStart = (s) => /* @__PURE__ */ new Date(`${s.date}T${s.startTime || "00:00"}:00`);
var sessionEnd = (s) => /* @__PURE__ */ new Date(`${s.date}T${s.endTime || s.startTime || "00:00"}:00`);
var minutesBetween = (start, end) => {
	if (!start || !end) return 0;
	const [a, b] = start.split(":").map(Number);
	const [c, d] = end.split(":").map(Number);
	return Math.max(0, c * 60 + d - (a * 60 + b));
};
var fmtDuration = (mins) => {
	const m = Number(mins) || 0;
	if (m < 60) return `${m} min`;
	return m % 60 ? `${Math.floor(m / 60)} hr ${m % 60} min` : `${m / 60} hr`;
};
var initials = (name = "") => name.replace(/^Dr\.?\s*/i, "").split(" ").filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("");
var uid = (prefix) => `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
var matches = (q, ...vals) => !q || vals.some((v) => String(v ?? "").toLowerCase().includes(q.trim().toLowerCase()));
var pct = (a, b) => b ? Math.round(a / b * 100) : 0;
var fmtCountdown = (ms) => {
	if (ms <= 0) return "Starting now";
	const s = Math.floor(ms / 1e3);
	const d = Math.floor(s / 86400);
	const h = Math.floor(s % 86400 / 3600);
	const m = Math.floor(s % 3600 / 60);
	if (d > 0) return `${d}d ${h}h ${m}m`;
	return `${pad(h)}:${pad(m)}:${pad(s % 60)}`;
};
var lastMonths = (n, ahead = 0) => {
	const out = [];
	const d = /* @__PURE__ */ new Date();
	d.setDate(1);
	for (let i = n - 1; i >= -ahead; i--) {
		const x = new Date(d.getFullYear(), d.getMonth() - i, 1);
		out.push({
			key: `${x.getFullYear()}-${pad(x.getMonth() + 1)}`,
			label: x.toLocaleDateString("en-IN", { month: "short" })
		});
	}
	return out;
};
var copyText = async (text) => {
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
var timeAgo = (iso) => {
	const mins = Math.round((Date.now() - new Date(iso).getTime()) / 6e4);
	if (mins < 1) return "Just now";
	if (mins < 60) return `${mins} min ago`;
	if (mins < 1440) return `${Math.floor(mins / 60)} hr ago`;
	return `${Math.floor(mins / 1440)} d ago`;
};
var u = (id) => `https://images.unsplash.com/photo-${id}?w=800&q=70&auto=format&fit=crop`;
var IMG = {
	tech: u("1576091160399-112ba8d25d1d"),
	clinic: u("1579684385127-1ef15d508118"),
	research: u("1530026405186-ed1f139313f8"),
	brain: u("1559757148-5c350d0d3c56"),
	hospital: u("1516549655169-df83a0774514"),
	consult: u("1551601651-2a8555f1a136"),
	lab: u("1532938911079-1b06ac7ceec7"),
	microscope: u("1581595220892-b0739db3ba8c"),
	stetho: u("1505751172876-fa1923c5c528"),
	care: u("1584982751601-97dcc096659c"),
	surgery: u("1576671081837-49000212a370"),
	ward: u("1538108149393-fbbd81895907"),
	scan: u("1631217868264-e5b90bb7e133"),
	p1: u("1612349317150-e413f6a5b16d"),
	p2: u("1559839734-2b71ea197ec2"),
	p3: u("1622253692010-333f2da6031d"),
	p4: u("1594824476967-48c8b964273f"),
	p5: u("1537368910025-700350fe46c7"),
	p6: u("1582750433449-648ed127bb54")
};
var SAMPLE_VIDEO = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";
var SAMPLE_PDF = "https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf";
var D = (id, name, email, phone, regNo, specialization, city, offset, status, hospital, qualification, avatar = "") => ({
	id,
	name,
	email,
	phone,
	regNo,
	specialization,
	city,
	registrationDate: dayOffset(offset),
	status,
	hospital,
	qualification,
	avatar
});
var buildDoctors = () => [
	D("d1", "Dr. Ananya Sharma", "doctor@medielixir.com", "+91 98200 14523", "MMC/2012/04521", "Cardiology", "Mumbai", -162, "Active", "Lilavati Hospital", "MD, DM (Cardiology)", IMG.p2),
	D("d2", "Dr. Rohan Mehta", "rohan.mehta@apollocare.in", "+91 98110 22871", "DMC/2010/11872", "Neurology", "New Delhi", -150, "Active", "Apollo Hospitals", "MD, DM (Neurology)"),
	D("d3", "Dr. Priya Nair", "priya.nair@amritahealth.in", "+91 94470 61209", "TCMC/2015/55310", "Pediatrics", "Kochi", -139, "Active", "Amrita Hospital", "MD (Pediatrics)"),
	D("d4", "Dr. Arjun Reddy", "arjun.reddy@yashodacare.in", "+91 99890 43765", "TSMC/2009/30418", "Orthopedics", "Hyderabad", -121, "Active", "Yashoda Hospitals", "MS (Orthopedics)"),
	D("d5", "Dr. Kavita Deshmukh", "kavita.deshmukh@rubyclinic.in", "+91 98220 78341", "MMC/2014/09877", "Dermatology", "Pune", -110, "Active", "Ruby Hall Clinic", "MD (Dermatology)"),
	D("d6", "Dr. Sandeep Iyer", "sandeep.iyer@fortismed.in", "+91 98450 90112", "KMC/2008/21654", "Oncology", "Bengaluru", -96, "Active", "Fortis Hospital", "MD, DM (Medical Oncology)"),
	D("d7", "Dr. Meera Krishnan", "meera.krishnan@kauveryhealth.in", "+91 98400 35579", "TNMC/2013/67102", "Endocrinology", "Chennai", -81, "Active", "Kauvery Hospital", "MD, DM (Endocrinology)"),
	D("d8", "Dr. Vikram Singh Rathore", "vikram.rathore@smshealth.in", "+91 94140 27786", "RMC/2011/14490", "General Medicine", "Jaipur", -67, "Active", "SMS Hospital", "MD (General Medicine)"),
	D("d9", "Dr. Farah Khan", "farah.khan@medantacare.in", "+91 98390 55203", "UPMC/2016/78231", "Gastroenterology", "Lucknow", -52, "Active", "Medanta Hospital", "MD, DM (Gastroenterology)"),
	D("d10", "Dr. Nikhil Banerjee", "nikhil.banerjee@amrihealth.in", "+91 98310 46692", "WBMC/2012/40256", "Radiology", "Kolkata", -38, "Active", "AMRI Hospitals", "MD (Radiodiagnosis)"),
	D("d11", "Dr. Sneha Patel", "sneha.patel@zydushealth.in", "+91 98250 11847", "GMC/2017/23019", "Cardiology", "Ahmedabad", -21, "Inactive", "Zydus Hospital", "MD, DM (Cardiology)"),
	D("d12", "Dr. Harpreet Kaur Gill", "harpreet.gill@pgicare.in", "+91 98140 63358", "PMC/2018/31770", "General Medicine", "Chandigarh", -9, "Active", "PGIMER", "MD (General Medicine)")
];
var buildEducators = () => [
	{
		id: "e1",
		name: "Dr. Rajesh Kulkarni",
		image: IMG.p3,
		designation: "Senior Interventional Cardiologist",
		specialization: "Cardiology",
		qualification: "MD, DM, FACC",
		experience: "22 years",
		email: "rajesh.kulkarni@medielixir.com",
		bio: "Leads the structural heart programme at a tertiary centre in Mumbai and has trained over 300 cardiology fellows in complex coronary interventions."
	},
	{
		id: "e2",
		name: "Dr. Sunita Venkataraman",
		image: IMG.p4,
		designation: "Professor of Neurology",
		specialization: "Neurology",
		qualification: "MD, DM (Neurology)",
		experience: "18 years",
		email: "sunita.v@medielixir.com",
		bio: "Stroke neurologist and researcher focused on acute stroke pathways and tele-neurology for tier-2 cities."
	},
	{
		id: "e3",
		name: "Dr. Amitabh Ghosh",
		image: IMG.p1,
		designation: "Head of Medical Oncology",
		specialization: "Oncology",
		qualification: "MD, DM, ECMO",
		experience: "20 years",
		email: "amitabh.ghosh@medielixir.com",
		bio: "Works on precision oncology and immunotherapy protocols, with a special interest in breast and lung cancers."
	},
	{
		id: "e4",
		name: "Dr. Lakshmi Menon",
		image: IMG.p2,
		designation: "Consultant Endocrinologist",
		specialization: "Endocrinology",
		qualification: "MD, DM (Endocrinology)",
		experience: "15 years",
		email: "lakshmi.menon@medielixir.com",
		bio: "Runs a high-volume diabetes and thyroid clinic and writes national practice recommendations on type 2 diabetes."
	},
	{
		id: "e5",
		name: "Dr. Imran Qureshi",
		image: IMG.p5,
		designation: "Consultant Gastroenterologist",
		specialization: "Gastroenterology",
		qualification: "MD, DM, FASGE",
		experience: "16 years",
		email: "imran.qureshi@medielixir.com",
		bio: "Advanced endoscopist teaching therapeutic endoscopy and the management of inflammatory bowel disease."
	},
	{
		id: "e6",
		name: "Dr. Neha Joshi",
		image: IMG.p6,
		designation: "Paediatric Intensivist",
		specialization: "Pediatrics",
		qualification: "MD, FNB (PICU)",
		experience: "12 years",
		email: "neha.joshi@medielixir.com",
		bio: "Trains paediatricians in emergency stabilisation, fluid management and paediatric sepsis bundles."
	}
];
var M = (n, title, description, category, fileType, sessionId, offset, access, status, downloads) => ({
	id: `m${n}`,
	title,
	description,
	category,
	fileType,
	fileName: "",
	fileUrl: "",
	externalUrl: SAMPLE_PDF,
	sessionId,
	publishDate: dayOffset(offset),
	access,
	status,
	downloads
});
var buildMaterials = () => [
	M(1, "ACS Management Pathway 2026", "One-page algorithm for NSTEMI and STEMI covering antiplatelets and timing of angiography.", "Medical Guideline", "PDF", "s1", -3, "All Doctors", "Published", 186),
	M(2, "ACS Update – Lecture Slides", "Slide deck used in the live session, including the case discussions.", "Presentation Slides", "PPT", "s1", -1, "Approved Registrants Only", "Published", 64),
	M(3, "Stroke Thrombolysis Checklist", "Inclusion and exclusion criteria with a door-to-needle time tracker.", "PDF Document", "PDF", "s2", -4, "All Doctors", "Published", 142),
	M(4, "Mechanical Thrombectomy: Extended Window Trials", "Summary of the landmark trials on late-window thrombectomy.", "Research Paper", "PDF", "s2", -6, "All Doctors", "Published", 77),
	M(5, "Immune-Related Adverse Events – Grading and Management", "Quick reference for recognising and treating irAEs by organ system.", "Medical Guideline", "PDF", "s3", -5, "All Doctors", "Published", 121),
	M(6, "Type 2 Diabetes Therapy Selector", "Decision aid for choosing second-line agents using cardiorenal risk.", "Study Notes", "PDF", "s4", -2, "All Doctors", "Published", 203),
	M(7, "IBD Treat-to-Target Summary", "Targets, monitoring intervals and escalation steps at a glance.", "Study Notes", "PDF", "s5", -2, "All Doctors", "Published", 58),
	M(8, "Paediatric Sepsis First Hour Bundle", "Printable bundle card for emergency rooms and paediatric wards.", "Medical Guideline", "PDF", "s6", -7, "All Doctors", "Published", 231),
	M(9, "Paediatric Sepsis – Lecture Slides", "Complete slide deck from the live class.", "Presentation Slides", "PPT", "s6", -5, "Approved Registrants Only", "Published", 89),
	M(10, "HFpEF Diagnostic Algorithm", "Stepwise approach using the H2FPEF score and echocardiography.", "PDF Document", "PDF", "s7", -15, "All Doctors", "Published", 167),
	M(11, "SGLT2 Inhibitors in Heart Failure: Evidence Review", "Review of the outcome trials and their relevance to practice.", "Research Paper", "PDF", "s7", -14, "All Doctors", "Published", 94),
	M(12, "TI-RADS Reporting Reference", "Scoring table and follow-up recommendations for thyroid nodules.", "Medical Guideline", "PDF", "s8", -26, "All Doctors", "Published", 113),
	M(13, "ECG Interpretation Workbook", "Thirty practice ECGs with annotated answers.", "Study Notes", "PDF", "", -40, "All Doctors", "Published", 276),
	M(14, "Antibiotic Stewardship Pocket Guide", "Empirical choices for common infections in adult medicine.", "Other Resource", "PDF", "", -33, "All Doctors", "Published", 149),
	M(15, "Chest CT Reporting Template", "Structured template for emergency chest CT reports.", "Other Resource", "DOC", "s10", -1, "All Doctors", "Draft", 0)
];
var X = (n, doctorId, materialId, offset) => ({
	id: `x${n}`,
	doctorId,
	materialId,
	date: dayOffset(offset)
});
var buildDownloads = () => [
	X(1, "d1", "m10", -12),
	X(2, "d1", "m13", -28),
	X(3, "d1", "m8", -5),
	X(4, "d2", "m3", -3),
	X(5, "d7", "m12", -20),
	X(6, "d12", "m8", -6),
	X(7, "d8", "m14", -15)
];
var N = (n, title, message, type, audience, offset, status, extra = {}) => ({
	id: `n${n}`,
	title,
	message,
	type,
	audience,
	specialty: "",
	doctorIds: [],
	date: dayOffset(offset),
	status,
	readBy: [],
	...extra
});
var buildNotifications = () => [
	N(1, "ACS Management Update is live now", "The session with Dr. Rajesh Kulkarni has started. Open Live Classes to join.", "Upcoming Session Reminder", "Registered Doctors", 0, "Sent"),
	N(2, "Stroke session starts in 2 days", "Acute Ischaemic Stroke: The First 60 Minutes begins at 6:30 PM. Add it to your calendar from My Registrations.", "Upcoming Session Reminder", "Registered Doctors", -1, "Sent"),
	N(3, "New recording: Paediatric Sepsis", "The recording of the First Hour Bundle class is now in the Recorded Sessions library.", "New Recording Available", "All Doctors", -4, "Sent", { readBy: ["d1"] }),
	N(4, "ACS Management Pathway 2026 added", "A new clinical pathway is available under Learning Materials.", "New Learning Material", "All Doctors", -3, "Sent"),
	N(5, "Psoriasis session cancelled", "Biologics and Small Molecules Compared has been cancelled. A new date will be announced soon.", "Session Cancellation", "All Doctors", -2, "Sent"),
	N(6, "Your registration is confirmed", "You are confirmed for Acute Coronary Syndrome: 2026 Management Update.", "Registration Confirmation", "Selected Doctors", -8, "Sent", {
		doctorIds: [
			"d1",
			"d11",
			"d8"
		],
		readBy: ["d1"]
	}),
	N(7, "Cardiology case series opens next month", "A four-part series on structural heart disease is being planned for cardiologists.", "General Announcement", "Specific Specialization", -6, "Sent", { specialty: "Cardiology" }),
	N(8, "Welcome to Medielixir", "Explore live sessions, watch recordings and download resources prepared by leading clinicians.", "General Announcement", "All Doctors", -30, "Sent", { readBy: ["d1"] }),
	N(9, "HFpEF recording and algorithm available", "Watch the recording and download the diagnostic algorithm from the library.", "New Recording Available", "All Doctors", -14, "Sent", { readBy: ["d1"] }),
	N(10, "Diabetes therapy session reminder", "Draft reminder for the Type 2 Diabetes session next week.", "Upcoming Session Reminder", "Registered Doctors", 0, "Draft")
];
var V = (id, title, description, specialty, speaker, offset, thumbnail, duration, sessionId, access, status, featured, views) => ({
	id,
	title,
	description,
	specialty,
	speaker,
	sessionDate: dayOffset(offset),
	thumbnail,
	videoUrl: SAMPLE_VIDEO,
	duration,
	sessionId,
	access,
	status,
	featured,
	views
});
var buildRecordings = () => [
	V("v1", "Paediatric Sepsis: The First Hour Bundle", "Full recording of the live class with PICU case discussions and Q&A.", "Pediatrics", "Dr. Neha Joshi", -6, IMG.care, 88, "s6", "All Doctors", "Published", true, 214),
	V("v2", "Heart Failure with Preserved Ejection Fraction", "Diagnostic algorithms and the four pillars of therapy in HFpEF.", "Cardiology", "Dr. Rajesh Kulkarni", -15, IMG.tech, 74, "s7", "All Doctors", "Published", true, 342),
	V("v3", "Thyroid Nodules: From Ultrasound to Decision", "TI-RADS scoring and FNAC indications with imaging examples.", "Endocrinology", "Dr. Lakshmi Menon", -27, IMG.scan, 59, "s8", "Approved Registrants Only", "Published", false, 127),
	V("v4", "ECG Masterclass: Recognising STEMI Mimics", "Twelve ECGs every physician should not miss, explained step by step.", "Cardiology", "Dr. Rajesh Kulkarni", -41, IMG.stetho, 52, "", "All Doctors", "Published", false, 418),
	V("v5", "Epilepsy: Choosing the First Anti-Seizure Medication", "A practical guide to drug selection by seizure type and patient profile.", "Neurology", "Dr. Sunita Venkataraman", -55, IMG.brain, 46, "", "All Doctors", "Published", false, 189),
	V("v6", "Breast Cancer Screening in Indian Practice", "Screening intervals, imaging choice and risk-based pathways.", "Oncology", "Dr. Amitabh Ghosh", -68, IMG.research, 63, "", "All Doctors", "Published", false, 156),
	V("v7", "Upper GI Bleed: Emergency Endoscopy Decisions", "Risk scores, timing of endoscopy and haemostasis techniques.", "Gastroenterology", "Dr. Imran Qureshi", -80, IMG.surgery, 57, "", "All Doctors", "Published", false, 98),
	V("v8", "Knee Osteoarthritis: Non-Surgical Management", "Draft recording awaiting final review before release.", "Orthopedics", "Dr. Arjun Reddy", -12, IMG.ward, 41, "", "All Doctors", "Draft", false, 0)
];
var W = (n, doctorId, recordingId, offset) => ({
	id: `w${n}`,
	doctorId,
	recordingId,
	date: dayOffset(offset)
});
var buildWatched = () => [
	W(1, "d1", "v2", -10),
	W(2, "d1", "v4", -30),
	W(3, "d2", "v5", -20),
	W(4, "d7", "v3", -18),
	W(5, "d12", "v1", -3),
	W(6, "d8", "v4", -25),
	W(7, "d3", "v1", -4)
];
var R = (n, doctorId, sessionId, offset, status) => ({
	id: `r${n}`,
	doctorId,
	sessionId,
	date: dayOffset(offset),
	status
});
var buildRegistrations = () => [
	R(1, "d1", "s1", -8, "Approved"),
	R(2, "d11", "s1", -7, "Approved"),
	R(3, "d8", "s1", -6, "Approved"),
	R(4, "d12", "s1", -3, "Pending"),
	R(5, "d1", "s2", -5, "Approved"),
	R(6, "d2", "s2", -5, "Approved"),
	R(7, "d8", "s2", -2, "Pending"),
	R(8, "d1", "s3", -1, "Pending"),
	R(9, "d6", "s3", -4, "Approved"),
	R(10, "d10", "s3", -2, "Rejected"),
	R(11, "d7", "s4", -3, "Approved"),
	R(12, "d12", "s4", -1, "Pending"),
	R(13, "d9", "s5", -2, "Approved"),
	R(14, "d1", "s6", -14, "Approved"),
	R(15, "d3", "s6", -13, "Approved"),
	R(16, "d12", "s6", -9, "Approved"),
	R(17, "d8", "s6", -10, "Cancelled"),
	R(18, "d1", "s7", -24, "Approved"),
	R(19, "d11", "s7", -22, "Approved"),
	R(20, "d8", "s7", -20, "Approved"),
	R(21, "d2", "s7", -19, "Approved"),
	R(22, "d7", "s8", -35, "Approved"),
	R(23, "d12", "s8", -33, "Approved"),
	R(24, "d10", "s8", -30, "Approved")
];
var A = (n, sessionId, doctorId, status, source = "Manual") => ({
	id: `a${n}`,
	sessionId,
	doctorId,
	status,
	source
});
var buildAttendance = () => [
	A(1, "s6", "d1", "Present"),
	A(2, "s6", "d3", "Present"),
	A(3, "s6", "d12", "Absent"),
	A(4, "s7", "d1", "Present"),
	A(5, "s7", "d11", "Present"),
	A(6, "s7", "d8", "Absent"),
	A(7, "s7", "d2", "Present"),
	A(8, "s8", "d7", "Present"),
	A(9, "s8", "d12", "Present"),
	A(10, "s8", "d10", "Present")
];
var S = (id, title, specialty, description, educatorId, speaker, speakerDesignation, speakerImage, offset, startTime, endTime, maxParticipants, thumbnail, meetUrl, status, featured = false) => {
	const [a, b] = startTime.split(":").map(Number);
	const [c, d] = endTime.split(":").map(Number);
	return {
		id,
		title,
		specialty,
		description,
		educatorId,
		speaker,
		speakerDesignation,
		speakerImage,
		date: dayOffset(offset),
		startTime,
		endTime,
		duration: c * 60 + d - (a * 60 + b),
		maxParticipants,
		thumbnail,
		meetUrl,
		registrationDeadline: dayOffset(offset - 1),
		status,
		featured
	};
};
var liveWindow = () => {
	const now = /* @__PURE__ */ new Date();
	const mins = Math.min(Math.max(now.getHours() * 60 + now.getMinutes() - 20, 0), 1350);
	const fmt = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
	return [fmt(mins), fmt(mins + 75)];
};
var buildSessions = () => {
	const [liveStart, liveEnd] = liveWindow();
	return [
		S("s1", "Acute Coronary Syndrome: 2026 Management Update", "Cardiology", "A case-based walkthrough of the latest evidence on risk stratification, antiplatelet strategy and timing of intervention in ACS.", "e1", "Dr. Rajesh Kulkarni", "Senior Interventional Cardiologist", IMG.p3, 0, liveStart, liveEnd, 150, IMG.stetho, "https://meet.google.com/mdx-acsu-pdt", "Live", true),
		S("s2", "Acute Ischaemic Stroke: The First 60 Minutes", "Neurology", "Door-to-needle workflows, imaging selection and thrombectomy referral criteria for emergency physicians and neurologists.", "e2", "Dr. Sunita Venkataraman", "Professor of Neurology", IMG.p4, 2, "18:30", "20:00", 120, IMG.brain, "https://meet.google.com/mdx-strk-sxm", "Upcoming", true),
		S("s3", "Immunotherapy in Solid Tumours: Practical Prescribing", "Oncology", "Patient selection, biomarker testing and managing immune-related adverse events in everyday oncology practice.", "e3", "Dr. Amitabh Ghosh", "Head of Medical Oncology", IMG.p1, 5, "19:00", "20:30", 100, IMG.research, "https://meet.google.com/mdx-immu-onc", "Upcoming", true),
		S("s4", "Type 2 Diabetes: Choosing Therapy Beyond Metformin", "Endocrinology", "How to individualise SGLT2 inhibitors, GLP-1 receptor agonists and insulin using cardiorenal risk.", "e4", "Dr. Lakshmi Menon", "Consultant Endocrinologist", IMG.p2, 9, "17:00", "18:15", 200, IMG.consult, "https://meet.google.com/mdx-diab-thr", "Upcoming"),
		S("s5", "Inflammatory Bowel Disease: Treat-to-Target in Practice", "Gastroenterology", "Monitoring strategies, biologic sequencing and when to escalate therapy in Crohn's disease and ulcerative colitis.", "e5", "Dr. Imran Qureshi", "Consultant Gastroenterologist", IMG.p5, 14, "18:00", "19:30", 60, IMG.lab, "", "Published"),
		S("s6", "Paediatric Sepsis: Recognition and the First Hour Bundle", "Pediatrics", "Early warning signs, fluid resuscitation and antibiotic timing with real PICU cases.", "e6", "Dr. Neha Joshi", "Paediatric Intensivist", IMG.p6, -6, "18:00", "19:30", 120, IMG.care, "https://meet.google.com/mdx-peds-sep", "Completed"),
		S("s7", "Heart Failure with Preserved Ejection Fraction", "Cardiology", "Diagnostic algorithms and the four pillars of therapy applied to HFpEF, with echo interpretation tips.", "e1", "Dr. Rajesh Kulkarni", "Senior Interventional Cardiologist", IMG.p3, -15, "19:00", "20:15", 150, IMG.tech, "https://meet.google.com/mdx-hfpe-car", "Completed"),
		S("s8", "Thyroid Nodules: From Ultrasound to Decision", "Endocrinology", "TI-RADS scoring, FNAC indications and follow-up intervals explained through imaging examples.", "e4", "Dr. Lakshmi Menon", "Consultant Endocrinologist", IMG.p2, -27, "17:30", "18:30", 100, IMG.scan, "https://meet.google.com/mdx-thyr-nod", "Completed"),
		S("s9", "Psoriasis: Biologics and Small Molecules Compared", "Dermatology", "An overview of systemic options and how to counsel patients on long-term treatment.", "", "Dr. Kavita Deshmukh", "Consultant Dermatologist", "", 7, "16:00", "17:00", 80, IMG.clinic, "", "Cancelled"),
		S("s10", "Emergency Radiology: Chest CT Pitfalls", "Radiology", "Common misses on emergency chest CT and a structured reporting approach.", "", "Dr. Nikhil Banerjee", "Consultant Radiologist", "", 21, "18:30", "19:30", 90, IMG.microscope, "", "Draft")
	];
};
var holdsSeat = (r) => r.status === "Pending" || r.status === "Approved";
var seatsLeft = (session, registrations) => Math.max(0, Number(session.maxParticipants || 0) - registrations.filter((r) => r.sessionId === session.id && holdsSeat(r)).length);
var findRegistration = (registrations, doctorId, sessionId) => registrations.find((r) => r.doctorId === doctorId && r.sessionId === sessionId);
var canRegister = (session, registrations, doctorId, now = today()) => {
	const existing = findRegistration(registrations, doctorId, session.id);
	if (existing && existing.status !== "Cancelled") return {
		ok: false,
		reason: "You are already registered for this session."
	};
	if (![
		"Published",
		"Upcoming",
		"Live"
	].includes(session.status)) return {
		ok: false,
		reason: "Registration is closed for this session."
	};
	if (session.registrationDeadline && session.registrationDeadline < now) return {
		ok: false,
		reason: "The registration deadline has passed."
	};
	if (seatsLeft(session, registrations) <= 0) return {
		ok: false,
		reason: "This session is full."
	};
	return { ok: true };
};
var notificationVisibleTo = (n, doctor, registrations) => {
	if (n.status !== "Sent" || !doctor) return false;
	if (n.audience === "All Doctors") return true;
	if (n.audience === "Registered Doctors") return registrations.some((r) => r.doctorId === doctor.id && holdsSeat(r));
	if (n.audience === "Specific Specialization") return n.specialty === doctor.specialization;
	if (n.audience === "Selected Doctors") return (n.doctorIds || []).includes(doctor.id);
	return false;
};
/** Checks whether a doctor can access a recording or material based on registration approval. */
var hasSessionAccess = (item, registrations, doctorId) => {
	if (item.access !== "Approved Registrants Only" || !item.sessionId) return true;
	return findRegistration(registrations, doctorId, item.sessionId)?.status === "Approved";
};
/** Computes consistent learning progress metrics for a doctor across portals and sidebar widgets. */
var doctorLearningStats = (doctorId, { sessions, registrations, attendance, recordings, watched, downloads }) => {
	const sessionMap = Object.fromEntries(sessions.map((s) => [s.id, s]));
	const myRegs = registrations.filter((r) => r.doctorId === doctorId);
	const activeRegs = myRegs.filter((r) => holdsSeat(r));
	const attended = attendance.filter((a) => a.doctorId === doctorId && a.status === "Present");
	const myWatched = watched.filter((w) => w.doctorId === doctorId);
	const myDownloads = downloads.filter((d) => d.doctorId === doctorId);
	const totalMinutes = attended.reduce((sum, a) => sum + (sessionMap[a.sessionId]?.duration || 0), 0) + myWatched.reduce((sum, w) => sum + (recordings.find((v) => v.id === w.recordingId)?.duration || 0), 0);
	return {
		myRegs,
		activeRegs,
		attended,
		myWatched,
		myDownloads,
		totalMinutes,
		hoursLearned: Number((totalMinutes / 60).toFixed(1))
	};
};
var DEMO_CREDENTIALS = {
	admin: {
		email: "admin@medielixir.com",
		password: "Admin@123"
	},
	doctor: {
		email: "doctor@medielixir.com",
		password: "Doctor@123"
	}
};
var AppContext = (0, import_react.createContext)(null);
var useApp = () => (0, import_react.useContext)(AppContext);
function AppProvider({ children }) {
	const [user, setUser] = (0, import_react.useState)(null);
	const [nav, setNav] = (0, import_react.useState)({
		view: "dashboard",
		params: {}
	});
	const [doctors, setDoctors] = (0, import_react.useState)(buildDoctors);
	const [sessions, setSessions] = (0, import_react.useState)(buildSessions);
	const [registrations, setRegistrations] = (0, import_react.useState)(buildRegistrations);
	const [attendance, setAttendance] = (0, import_react.useState)(buildAttendance);
	const [recordings, setRecordings] = (0, import_react.useState)(buildRecordings);
	const [watched, setWatched] = (0, import_react.useState)(buildWatched);
	const [materials, setMaterials] = (0, import_react.useState)(buildMaterials);
	const [downloads, setDownloads] = (0, import_react.useState)(buildDownloads);
	const [educators, setEducators] = (0, import_react.useState)(buildEducators);
	const [notifications, setNotifications] = (0, import_react.useState)(buildNotifications);
	const [content, setContent] = (0, import_react.useState)(buildContent);
	const [settings, setSettings] = (0, import_react.useState)(buildSettings);
	const [meet, setMeet] = (0, import_react.useState)(buildMeet);
	const [activities, setActivities] = (0, import_react.useState)(buildActivities);
	const [studyNotes, setStudyNotes] = (0, import_react.useState)({});
	const [toasts, setToasts] = (0, import_react.useState)([]);
	const [confirmState, setConfirmState] = (0, import_react.useState)(null);
	const toast = (0, import_react.useCallback)((message, type = "success") => {
		const id = uid("t");
		setToasts((t) => [...t, {
			id,
			message,
			type
		}]);
		setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
	}, []);
	const dismissToast = (0, import_react.useCallback)((id) => setToasts((t) => t.filter((x) => x.id !== id)), []);
	const confirm = (0, import_react.useCallback)((opts) => setConfirmState(opts), []);
	const log = (0, import_react.useCallback)((text) => setActivities((a) => [{
		id: uid("act"),
		text,
		time: (/* @__PURE__ */ new Date()).toISOString()
	}, ...a].slice(0, 40)), []);
	const navigate = (0, import_react.useCallback)((view, params = {}) => {
		setNav({
			view,
			params
		});
		window.scrollTo({ top: 0 });
	}, []);
	const setters = (0, import_react.useMemo)(() => ({
		doctors: setDoctors,
		sessions: setSessions,
		registrations: setRegistrations,
		recordings: setRecordings,
		materials: setMaterials,
		educators: setEducators,
		notifications: setNotifications
	}), []);
	const save = (0, import_react.useCallback)((collection, item, prefix) => {
		const isNew = !item.id;
		const record = isNew ? {
			...item,
			id: uid(prefix)
		} : item;
		setters[collection]((list) => isNew ? [record, ...list] : list.map((x) => x.id === record.id ? {
			...x,
			...record
		} : x));
		return record;
	}, [setters]);
	const patch = (0, import_react.useCallback)((collection, id, changes) => setters[collection]((list) => list.map((x) => x.id === id ? {
		...x,
		...changes
	} : x)), [setters]);
	const remove = (0, import_react.useCallback)((collection, id) => {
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
			setRecordings((l) => l.map((v) => v.sessionId === id ? {
				...v,
				sessionId: ""
			} : v));
			setMaterials((l) => l.map((m) => m.sessionId === id ? {
				...m,
				sessionId: ""
			} : m));
		}
	}, [setters]);
	const login = (0, import_react.useCallback)((email, password, role) => {
		const e = email.trim().toLowerCase();
		if (role === "admin") {
			if (e === DEMO_CREDENTIALS.admin.email && password === DEMO_CREDENTIALS.admin.password) {
				setUser({ role: "admin" });
				setNav({
					view: "dashboard",
					params: {}
				});
				return { ok: true };
			}
			return {
				ok: false,
				error: "Incorrect admin email or password."
			};
		}
		const doctor = doctors.find((d) => d.email.toLowerCase() === e);
		if (!doctor || password !== DEMO_CREDENTIALS.doctor.password) return {
			ok: false,
			error: "Incorrect doctor email or password."
		};
		if (doctor.status !== "Active") return {
			ok: false,
			error: "This account is deactivated. Please contact Medielixir support."
		};
		setUser({
			role: "doctor",
			doctorId: doctor.id
		});
		setNav({
			view: "dashboard",
			params: {}
		});
		return { ok: true };
	}, [doctors]);
	const logout = (0, import_react.useCallback)(() => {
		setUser(null);
		setNav({
			view: "dashboard",
			params: {}
		});
	}, []);
	const registerForSession = (0, import_react.useCallback)((doctorId, sessionId) => {
		const session = sessions.find((s) => s.id === sessionId);
		if (!session) return {
			ok: false,
			reason: "Session not found."
		};
		const check = canRegister(session, registrations, doctorId);
		if (!check.ok) return check;
		const status = settings.autoApprove ? "Approved" : "Pending";
		const existing = findRegistration(registrations, doctorId, sessionId);
		if (existing) setRegistrations((l) => l.map((r) => r.id === existing.id ? {
			...r,
			status,
			date: today()
		} : r));
		else setRegistrations((l) => [{
			id: uid("r"),
			doctorId,
			sessionId,
			date: today(),
			status
		}, ...l]);
		return {
			ok: true,
			status
		};
	}, [
		sessions,
		registrations,
		settings.autoApprove
	]);
	const setRegistrationStatus = (0, import_react.useCallback)((ids, status) => {
		const set = new Set([].concat(ids));
		setRegistrations((l) => l.map((r) => set.has(r.id) ? {
			...r,
			status
		} : r));
	}, []);
	const markAttendance = (0, import_react.useCallback)((sessionId, doctorId, status, source = "Manual") => {
		setAttendance((l) => {
			const existing = l.find((a) => a.sessionId === sessionId && a.doctorId === doctorId);
			if (existing) return l.map((a) => a === existing ? {
				...a,
				status,
				source
			} : a);
			return [...l, {
				id: uid("a"),
				sessionId,
				doctorId,
				status,
				source
			}];
		});
	}, []);
	const markWatched = (0, import_react.useCallback)((doctorId, recordingId) => {
		setWatched((l) => l.some((w) => w.doctorId === doctorId && w.recordingId === recordingId) ? l : [...l, {
			id: uid("w"),
			doctorId,
			recordingId,
			date: today()
		}]);
	}, []);
	const markDownloaded = (0, import_react.useCallback)((doctorId, materialId) => {
		setDownloads((l) => l.some((d) => d.doctorId === doctorId && d.materialId === materialId) ? l : [...l, {
			id: uid("x"),
			doctorId,
			materialId,
			date: today()
		}]);
	}, []);
	const markNotificationRead = (0, import_react.useCallback)((ids, doctorId) => {
		const set = new Set([].concat(ids));
		setNotifications((l) => l.map((n) => set.has(n.id) && !n.readBy.includes(doctorId) ? {
			...n,
			readBy: [...n.readBy, doctorId]
		} : n));
	}, []);
	const saveStudyNote = (0, import_react.useCallback)((doctorId, recordingId, text) => {
		setStudyNotes((prev) => ({
			...prev,
			[`${doctorId}:${recordingId}`]: text
		}));
	}, []);
	const value = {
		user,
		currentDoctor: user?.role === "doctor" ? doctors.find((d) => d.id === user.doctorId) : null,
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
		setConfirmState
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppContext.Provider, {
		value,
		children
	});
}
var escape = (v) => {
	const s = String(v ?? "");
	return /[",\n]/.test(s) ? `"${s.replace(/"/g, "\"\"")}"` : s;
};
var downloadFile = (filename, content, type) => {
	const blob = new Blob([content], { type });
	const url = URL.createObjectURL(blob);
	const a = document.createElement("a");
	a.href = url;
	a.download = filename;
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(url), 1e3);
};
var toCSV = (columns, rows) => [columns.map((c) => escape(c.label)).join(","), ...rows.map((r) => columns.map((c) => escape(c.value(r))).join(","))].join("\n");
var downloadCSV = (filename, columns, rows) => downloadFile(filename, "﻿" + toCSV(columns, rows), "text/csv;charset=utf-8;");
var wait = (ms) => new Promise((r) => setTimeout(r, ms));
var letters = (n) => Array.from({ length: n }, () => "abcdefghijkmnopqrstuvwxyz"[Math.floor(Math.random() * 25)]).join("");
async function connectGoogleAccount() {
	await wait(900);
	return {
		connected: true,
		account: "workspace@medielixir.com",
		connectedAt: (/* @__PURE__ */ new Date()).toISOString()
	};
}
async function disconnectGoogleAccount() {
	await wait(400);
	return {
		connected: false,
		account: "",
		connectedAt: ""
	};
}
async function createMeetLink() {
	await wait(700);
	return `https://meet.google.com/${letters(3)}-${letters(4)}-${letters(3)}`;
}
async function fetchMeetAttendance(doctorIds) {
	await wait(1100);
	return doctorIds.map((doctorId, i) => ({
		doctorId,
		status: i % 5 === 3 ? "Absent" : "Present"
	}));
}
function useLookups() {
	const { doctors, sessions } = useApp();
	return (0, import_react.useMemo)(() => ({
		doctor: Object.fromEntries(doctors.map((d) => [d.id, d])),
		session: Object.fromEntries(sessions.map((s) => [s.id, s]))
	}), [doctors, sessions]);
}
var PATHS = {
	grid: "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z",
	video: "M23 7l-7 5 7 5V7z M3 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
	calendar: "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M16 2v4 M8 2v4 M3 10h18",
	users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75",
	user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
	clipboard: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2 M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z M9 14l2 2 4-4",
	checkCircle: "M22 11.08V12a10 10 0 1 1-5.93-9.14 M22 4L12 14.01l-3-3",
	check: "M20 6L9 17l-5-5",
	play: "M5 3l14 9-14 9V3z",
	playCircle: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M10 8l6 4-6 4V8z",
	book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20 M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z",
	award: "M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M8.21 13.89L7 23l5-3 5 3-1.21-9.12",
	bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0",
	chart: "M18 20V10 M12 20V4 M6 20v-6",
	globe: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M2 12h20 M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z",
	settings: "M4 21v-7 M4 10V3 M12 21v-9 M12 8V3 M20 21v-5 M20 12V3 M1 14h6 M9 8h6 M17 16h6",
	logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9",
	search: "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16z M21 21l-4.35-4.35",
	menu: "M3 12h18 M3 6h18 M3 18h18",
	x: "M18 6L6 18 M6 6l12 12",
	plus: "M12 5v14 M5 12h14",
	edit: "M12 20h9 M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z",
	trash: "M3 6h18 M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6 M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
	eye: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
	eyeOff: "M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94 M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19 M1 1l22 22",
	copy: "M11 9h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1",
	link: "M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71 M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",
	download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M7 10l5 5 5-5 M12 15V3",
	upload: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4 M17 8l-5-5-5 5 M12 3v12",
	chevronLeft: "M15 18l-6-6 6-6",
	chevronRight: "M9 18l6-6-6-6",
	chevronDown: "M6 9l6 6 6-6",
	clock: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2",
	alert: "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01",
	file: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8",
	mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M22 6l-10 7L2 6",
	phone: "M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z M12 18h.01",
	mapPin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6z",
	star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
	external: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6 M15 3h6v6 M10 14L21 3",
	compass: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M16.24 7.76l-2.12 6.36-6.36 2.12 2.12-6.36 6.36-2.12z",
	refresh: "M23 4v6h-6 M1 20v-6h6 M3.51 9a9 9 0 0 1 14.85-3.36L23 10 M1 14l4.64 4.36A9 9 0 0 0 20.49 15",
	send: "M22 2L11 13 M22 2l-7 20-4-9-9-4 20-7z",
	activity: "M22 12h-4l-3 9L9 3l-3 9H2",
	lock: "M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z M7 11V7a5 5 0 0 1 10 0v4",
	slash: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M4.93 4.93l14.14 14.14",
	sidebar: "M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z M9 3v18",
	sort: "M7 4v16 M3 8l4-4 4 4 M17 20V4 M13 16l4 4 4-4",
	sliders: "M4 21v-7 M4 10V3 M12 21v-9 M12 8V3 M20 21v-5 M20 12V3 M1 14h6 M9 8h6 M17 16h6",
	info: "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 16v-4 M12 8h.01",
	shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
	calendarPlus: "M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8 M16 2v4 M8 2v4 M3 10h18 M19 16v6 M16 19h6",
	checkSquare: "M9 11l3 3L22 4 M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11",
	filter: "M22 3H2l8 9.46V19l4 2v-8.54L22 3z",
	bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
	arrowRight: "M5 12h14 M12 5l7 7-7 7",
	graduationCap: "M22 10v6 M2 10l10-5 10 5-10 5-10-5z M6 12v5c3 3 9 3 12 0v-5",
	layers: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5",
	fileText: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
	sparkles: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z M19 3v4 M21 5h-4"
};
function Icon({ name, size = 18, className = "", strokeWidth = 1.8 }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		width: size,
		height: size,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: `shrink-0 ${className}`,
		"aria-hidden": "true",
		children: (PATHS[name] || "").split(" M").map((d, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: i === 0 ? d : `M${d}` }, i))
	});
}
var inputClass = "w-full rounded-lg border border-border bg-card px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/15 disabled:bg-muted";
function Logo({ light = false, compact = false }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-2.5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: "activity",
				size: 20,
				strokeWidth: 2.4
			})
		}), !compact && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: `text-xl font-extrabold tracking-tight ${light ? "text-navy-foreground" : "text-navy"}`,
			children: ["Medi", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: light ? "text-emerald" : "text-primary",
				children: "elixir"
			})]
		})]
	});
}
var BUTTON_VARIANTS = {
	primary: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-xs",
	navy: "bg-navy text-navy-foreground hover:bg-navy/90",
	success: "bg-emerald text-accent-foreground hover:bg-emerald/90",
	outline: "border border-border bg-card text-foreground hover:bg-muted",
	ghost: "text-foreground hover:bg-muted",
	danger: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
	dangerOutline: "border border-destructive/30 bg-card text-destructive hover:bg-destructive/5"
};
var BUTTON_SIZES = {
	sm: "h-9 px-3 text-sm",
	md: "h-10 px-4 text-sm",
	lg: "h-12 px-5 text-base"
};
function Button({ variant = "primary", size = "md", icon, children, className = "", type = "button", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type,
		className: `inline-flex items-center justify-center gap-2 rounded-lg font-semibold whitespace-nowrap transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 disabled:cursor-not-allowed disabled:opacity-50 ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${className}`,
		...props,
		children: [icon && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: icon,
			size: 16
		}), children]
	});
}
function IconButton({ icon, label, tone = "default", className = "", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		title: label,
		"aria-label": label,
		className: `inline-flex size-9 items-center justify-center rounded-lg transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 disabled:opacity-40 ${{
			default: "text-muted-foreground hover:bg-muted hover:text-foreground",
			primary: "text-primary hover:bg-primary/10",
			success: "text-success hover:bg-success/10",
			danger: "text-destructive hover:bg-destructive/10"
		}[tone]} ${className}`,
		...props,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: icon,
			size: 17
		})
	});
}
var STATUS_TONES = {
	Approved: "success",
	Active: "success",
	Completed: "success",
	Present: "success",
	Published: "success",
	Sent: "success",
	Connected: "success",
	Upcoming: "primary",
	Live: "live",
	Pending: "warning",
	Draft: "neutral",
	"Not connected": "neutral",
	"Not marked": "neutral",
	Rejected: "danger",
	Cancelled: "danger",
	Absent: "danger",
	Inactive: "danger"
};
var TONE_CLASSES = {
	success: ["bg-success/10", "bg-success"],
	primary: ["bg-primary/10", "bg-primary"],
	warning: ["bg-warning/15", "bg-warning"],
	danger: ["bg-destructive/10", "bg-destructive"],
	live: ["bg-destructive/10", "bg-destructive animate-pulse"],
	neutral: ["bg-muted", "bg-muted-foreground"],
	navy: ["bg-navy/10", "bg-navy"]
};
function Badge({ tone = "neutral", children, dot = true }) {
	const [bg, dotClass] = TONE_CLASSES[tone] || TONE_CLASSES.neutral;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
		className: `inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap text-foreground ${bg}`,
		children: [dot && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-1.5 rounded-full ${dotClass}` }), children]
	});
}
var StatusBadge = ({ status }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
	tone: STATUS_TONES[status] || "neutral",
	children: status
});
var statusTone = (status) => STATUS_TONES[status] || "neutral";
var toneDot = (tone) => (TONE_CLASSES[tone] || TONE_CLASSES.neutral)[1];
var toneBg = (tone) => (TONE_CLASSES[tone] || TONE_CLASSES.neutral)[0];
function Card({ children, className = "", title, action, padded = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: `min-w-0 rounded-2xl border border-border bg-card shadow-card ${className}`,
		children: [title && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "flex items-center justify-between gap-3 border-b border-border px-5 py-4",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "min-w-0 truncate text-base font-bold text-navy",
				children: title
			}), action]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: padded ? "p-4 sm:p-5" : "",
			children
		})]
	});
}
function PageHeader({ title, subtitle, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-2xl font-extrabold tracking-tight text-navy",
				children: title
			}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm text-muted-foreground",
				children: subtitle
			})]
		}), children && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex flex-wrap items-center gap-2",
			children
		})]
	});
}
function StatCard({ icon, label, value, hint, tone = "primary" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-w-0 rounded-2xl border border-border bg-card p-4 shadow-card sm:p-5",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-2.5 sm:gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium text-muted-foreground sm:text-sm",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-1.5 text-2xl font-extrabold tracking-tight text-navy sm:mt-2 sm:text-3xl",
					children: value
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: `flex size-9 shrink-0 items-center justify-center rounded-xl sm:size-11 ${{
					primary: "bg-primary/10 text-primary",
					navy: "bg-navy/10 text-navy",
					emerald: "bg-emerald/15 text-emerald",
					warning: "bg-warning/15 text-warning"
				}[tone]}`,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					name: icon,
					size: 18
				})
			})]
		}), hint && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-2 truncate text-xs text-muted-foreground",
			children: hint
		})]
	});
}
function EmptyState({ icon = "search", title, text, action }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-col items-center justify-center px-6 py-12 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					name: icon,
					size: 24
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-base font-bold text-navy",
				children: title
			}),
			text && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 max-w-sm text-sm text-muted-foreground",
				children: text
			}),
			action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4",
				children: action
			})
		]
	});
}
function Avatar({ name, src, size = "md" }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setFailed(false), [src]);
	const sizes = {
		sm: "size-8 text-xs",
		md: "size-10 text-sm",
		lg: "size-16 text-xl",
		xl: "size-24 text-3xl"
	};
	if (src && !failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt: name,
		onError: () => setFailed(true),
		loading: "lazy",
		className: `shrink-0 rounded-full object-cover ${sizes[size]}`
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: `flex shrink-0 items-center justify-center rounded-full bg-primary/10 font-bold text-primary ${sizes[size]}`,
		"aria-hidden": "true",
		children: initials(name) || "?"
	});
}
function Thumb({ src, alt, className = "", icon = "video" }) {
	const [failed, setFailed] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setFailed(false), [src]);
	if (src && !failed) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
		src,
		alt,
		onError: () => setFailed(true),
		className: `bg-muted object-cover ${className}`
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `flex items-center justify-center bg-navy text-navy-foreground/60 ${className}`,
		role: "img",
		"aria-label": alt,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: icon,
			size: 28
		})
	});
}
function SearchInput({ value, onChange, placeholder = "Search…", className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
		className: `relative block ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "sr-only",
				children: placeholder
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: "search",
				size: 16,
				className: "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "search",
				value,
				onChange: (e) => onChange(e.target.value),
				placeholder,
				className: `${inputClass} pl-9`
			})
		]
	});
}
function Select({ value, onChange, options, label, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
		"aria-label": label,
		value,
		onChange: (e) => onChange(e.target.value),
		className: `${inputClass} ${className}`,
		children: options.map((o) => {
			const opt = typeof o === "string" ? {
				value: o,
				label: o
			} : o;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
				value: opt.value,
				children: opt.label
			}, opt.value);
		})
	});
}
function Toggle({ checked, onChange, label }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		type: "button",
		role: "switch",
		"aria-checked": checked,
		"aria-label": label,
		onClick: () => onChange(!checked),
		className: `relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-primary/30 ${checked ? "bg-primary" : "bg-border"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `inline-block size-5 rounded-full bg-card shadow-sm transition-transform ${checked ? "translate-x-5.5" : "translate-x-0.5"}` })
	});
}
function Tabs({ tabs, value, onChange }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "inline-flex max-w-full gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1",
		role: "tablist",
		children: tabs.map((t) => {
			const tab = typeof t === "string" ? {
				value: t,
				label: t
			} : t;
			const active = tab.value === value;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				role: "tab",
				"aria-selected": active,
				onClick: () => onChange(tab.value),
				className: `rounded-lg px-3.5 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${active ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`,
				children: tab.label
			}, tab.value);
		})
	});
}
function Modal({ title, onClose, children, footer, size = "md" }) {
	(0, import_react.useEffect)(() => {
		const onKey = (e) => e.key === "Escape" && onClose();
		document.addEventListener("keydown", onKey);
		const prev = document.body.style.overflow;
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKey);
			document.body.style.overflow = prev;
		};
	}, [onClose]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute inset-0 bg-navy/50",
			onClick: onClose,
			"aria-hidden": "true"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "dialog",
			"aria-modal": "true",
			"aria-label": title,
			className: `animate-in-up relative flex max-h-[92vh] w-full flex-col rounded-t-2xl bg-card shadow-card sm:rounded-2xl ${{
				sm: "max-w-md",
				md: "max-w-2xl",
				lg: "max-w-4xl"
			}[size]}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "flex items-center justify-between gap-3 border-b border-border px-5 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "min-w-0 truncate text-lg font-bold text-navy",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "x",
						label: "Close",
						onClick: onClose
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1 overflow-y-auto p-5",
					children
				}),
				footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
					className: "flex flex-wrap justify-end gap-2 border-t border-border px-5 py-4",
					children: footer
				})
			]
		})]
	});
}
function ConfirmDialog({ state, onClose }) {
	if (!state) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: state.title,
		size: "sm",
		onClose,
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			onClick: onClose,
			children: "Cancel"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: state.danger ? "danger" : "primary",
			onClick: () => {
				state.onConfirm();
				onClose();
			},
			children: state.confirmLabel || "Confirm"
		})] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm leading-relaxed text-muted-foreground",
			children: state.message
		})
	});
}
function Toasts({ toasts, onDismiss }) {
	const styles = {
		success: ["checkCircle", "text-success"],
		error: ["alert", "text-destructive"],
		info: ["bell", "text-primary"]
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "pointer-events-none fixed inset-x-0 bottom-4 z-[60] flex flex-col items-center gap-2 px-4 sm:inset-x-auto sm:right-4 sm:items-end",
		"aria-live": "polite",
		children: toasts.map((t) => {
			const [icon, color] = styles[t.type] || styles.success;
			return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				role: "status",
				className: "animate-in-up pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: icon,
						size: 18,
						className: `mt-0.5 ${color}`
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "min-w-0 flex-1 text-sm font-medium text-foreground",
						children: t.message
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						"aria-label": "Dismiss",
						onClick: () => onDismiss(t.id),
						className: "text-muted-foreground hover:text-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "x",
							size: 16
						})
					})
				]
			}, t.id);
		})
	});
}
function BarChart({ data, tone = "bg-primary", suffix = "" }) {
	const max = Math.max(1, ...data.map((d) => d.value));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex h-48 items-end gap-2 sm:gap-4",
		children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "text-xs font-bold text-navy",
					children: [d.value, suffix]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: `w-full max-w-12 rounded-t-lg transition-all ${tone}`,
					style: { height: `${Math.max(3, d.value / max * 78)}%` }
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "w-full truncate text-center text-xs text-muted-foreground",
					children: d.label
				})
			]
		}, d.label))
	});
}
function BarList({ data, tone = "bg-primary", max, empty = "No data for this selection." }) {
	const top = max ?? Math.max(1, ...data.map((d) => d.value));
	if (!data.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "py-6 text-center text-sm text-muted-foreground",
		children: empty
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
		className: "space-y-4",
		children: data.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-1.5 flex items-center justify-between gap-3 text-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "min-w-0 truncate font-medium text-foreground",
				children: d.label
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "shrink-0 font-bold text-navy",
				children: d.display ?? d.value
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "h-2 overflow-hidden rounded-full bg-muted",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: `h-full rounded-full ${tone}`,
				style: { width: `${Math.min(100, d.value / top * 100)}%` }
			})
		})] }, d.label))
	});
}
function DemoNote({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-start gap-3 rounded-xl border border-warning/40 bg-warning/10 px-4 py-3 text-sm text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			name: "alert",
			size: 18,
			className: "mt-0.5 text-warning"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-bold",
				children: "Demo Mode. "
			}), children]
		})]
	});
}
/** Compact horizontal progress bar for course capacity or learning progress. */
function ProgressBar({ value, max = 100, tone = "bg-primary", className = "" }) {
	const pct = max ? Math.min(100, Math.max(0, Math.round(value / max * 100))) : 0;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `h-2 w-full overflow-hidden rounded-full bg-muted ${className}`,
		role: "progressbar",
		"aria-valuenow": pct,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: `h-full rounded-full transition-all ${tone}`,
			style: { width: `${pct}%` }
		})
	});
}
/** Lightweight inline SVG circular progress indicator for CME and learning goals. */
function ProgressRing({ value, max = 100, size = 60, stroke = 6, tone = "text-primary", centerText }) {
	const pct = max ? Math.min(100, Math.max(0, Math.round(value / max * 100))) : 0;
	const radius = (size - stroke) / 2;
	const circ = 2 * Math.PI * radius;
	const offset = circ - pct / 100 * circ;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative inline-flex shrink-0 items-center justify-center",
		style: {
			width: size,
			height: size
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
			width: size,
			height: size,
			className: "-rotate-90",
			"aria-hidden": "true",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: stroke,
				className: "text-muted"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
				cx: size / 2,
				cy: size / 2,
				r: radius,
				fill: "none",
				stroke: "currentColor",
				strokeWidth: stroke,
				strokeLinecap: "round",
				strokeDasharray: circ,
				strokeDashoffset: offset,
				className: tone
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "absolute text-xs font-extrabold text-navy",
			children: centerText ?? `${pct}%`
		})]
	});
}
/** Editorial section heading used across Doctor Academy shelves and catalogs. */
function SectionHeading({ title, subtitle, action, className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: `flex flex-wrap items-end justify-between gap-3 ${className}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "text-lg font-extrabold tracking-tight text-navy sm:text-xl",
				children: title
			}), subtitle && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-0.5 text-sm text-muted-foreground",
				children: subtitle
			})]
		}), action && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "shrink-0",
			children: action
		})]
	});
}
function DataTable({ columns, rows, pageSize = 8, empty, minWidth = "min-w-[720px]" }) {
	const [page, setPage] = (0, import_react.useState)(1);
	const [sort, setSort] = (0, import_react.useState)(null);
	const sorted = (0, import_react.useMemo)(() => {
		if (!sort) return rows;
		const col = columns.find((c) => c.key === sort.key);
		if (!col?.sort) return rows;
		return [...rows].sort((a, b) => {
			const x = col.sort(a);
			const y = col.sort(b);
			const r = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
			return sort.dir === "asc" ? r : -r;
		});
	}, [
		rows,
		sort,
		columns
	]);
	const pages = Math.max(1, Math.ceil(sorted.length / pageSize));
	(0, import_react.useEffect)(() => {
		if (page > pages) setPage(pages);
	}, [page, pages]);
	const visible = sorted.slice((page - 1) * pageSize, page * pageSize);
	if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, { ...empty || { title: "Nothing to show yet" } });
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "overflow-x-auto",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
			className: `w-full text-left text-sm ${minWidth}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
				className: "border-b border-border bg-muted/60 text-xs tracking-wide text-muted-foreground uppercase",
				children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", {
					scope: "col",
					className: `px-4 py-3 font-semibold whitespace-nowrap ${c.className || ""}`,
					children: c.sort ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "inline-flex items-center gap-1 uppercase hover:text-foreground",
						onClick: () => setSort((s) => s?.key === c.key ? {
							key: c.key,
							dir: s.dir === "asc" ? "desc" : "asc"
						} : {
							key: c.key,
							dir: "asc"
						}),
						children: [c.label, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "sort",
							size: 12,
							className: sort?.key === c.key ? "text-primary" : ""
						})]
					}) : c.label
				}, c.key))
			}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: visible.map((row) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", {
				className: "border-b border-border last:border-0 hover:bg-muted/40",
				children: columns.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					className: `px-4 py-3 align-middle ${c.className || ""}`,
					children: c.render ? c.render(row) : row[c.key]
				}, c.key))
			}, row.id)) })]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3 text-sm text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
			"Showing ",
			(page - 1) * pageSize + 1,
			"–",
			Math.min(page * pageSize, sorted.length),
			" of ",
			sorted.length
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "sm",
					icon: "chevronLeft",
					disabled: page === 1,
					onClick: () => setPage(page - 1),
					children: "Previous"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "px-1 font-semibold text-foreground",
					children: [
						"Page ",
						page,
						" of ",
						pages
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "outline",
					size: "sm",
					disabled: page === pages,
					onClick: () => setPage(page + 1),
					children: ["Next", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "chevronRight",
						size: 16
					})]
				})
			]
		})]
	})] });
}
function ImportModal({ session, doctorIds, onClose }) {
	const { markAttendance, toast, log } = useApp();
	const look = useLookups();
	const [step, setStep] = (0, import_react.useState)("idle");
	const [result, setResult] = (0, import_react.useState)([]);
	const run = async () => {
		setStep("loading");
		setResult(await fetchMeetAttendance(doctorIds));
		setStep("preview");
	};
	const apply = () => {
		result.forEach((r) => markAttendance(session.id, r.doctorId, r.status, "Meet import (demo)"));
		log(`Imported demo Google Meet attendance for “${session.title}”`);
		toast(`Attendance updated for ${result.length} doctors.`);
		onClose();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: "Import Google Meet Attendance",
		onClose,
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onClose,
				children: "Cancel"
			}),
			step === "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "download",
				disabled: !doctorIds.length,
				onClick: run,
				children: "Start demo import"
			}),
			step === "preview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "check",
				onClick: apply,
				children: "Apply attendance"
			})
		] }),
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "This import is simulated. No attendance is retrieved from Google — sample results are generated so you can try the workflow." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-4 text-sm text-muted-foreground",
				children: ["Session: ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-foreground",
					children: session.title
				})]
			}),
			step === "idle" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm text-muted-foreground",
				children: doctorIds.length ? `${doctorIds.length} approved doctors will be checked against the sample meeting report.` : "This session has no approved registrations to import attendance for."
			}),
			step === "loading" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 py-8 text-sm font-medium text-foreground",
				role: "status",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-5 animate-spin rounded-full border-2 border-border border-t-primary" }), "Reading the sample meeting report…"]
			}),
			step === "preview" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mt-4 divide-y divide-border rounded-xl border border-border",
				children: result.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex items-center justify-between gap-3 px-4 py-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 truncate text-sm font-medium",
						children: look.doctor[r.doctorId]?.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status })]
				}, r.doctorId))
			})
		]
	});
}
function Attendance() {
	const { sessions, registrations, attendance, params, markAttendance, toast } = useApp();
	const look = useLookups();
	const [selectedId, setSelectedId] = (0, import_react.useState)(params.sessionId || null);
	const [filter, setFilter] = (0, import_react.useState)("All");
	const [q, setQ] = (0, import_react.useState)("");
	const [importing, setImporting] = (0, import_react.useState)(false);
	const summary = sessions.map((s) => {
		const approved = registrations.filter((r) => r.sessionId === s.id && r.status === "Approved");
		const records = attendance.filter((a) => a.sessionId === s.id && approved.some((r) => r.doctorId === a.doctorId));
		const attended = records.filter((a) => a.status === "Present").length;
		const absent = records.filter((a) => a.status === "Absent").length;
		return {
			...s,
			registered: approved.length,
			attended,
			absent,
			rate: pct(attended, approved.length)
		};
	}).filter((s) => s.registered > 0 || ["Live", "Completed"].includes(s.status)).sort((a, b) => b.date.localeCompare(a.date));
	const exportSummary = () => {
		const rows = summary.filter((s) => filter === "All" || s.id === filter);
		downloadCSV(`medielixir-attendance-${today()}.csv`, [
			{
				label: "Session Name",
				value: (s) => s.title
			},
			{
				label: "Session Date",
				value: (s) => s.date
			},
			{
				label: "Registered Doctors",
				value: (s) => s.registered
			},
			{
				label: "Attended Doctors",
				value: (s) => s.attended
			},
			{
				label: "Absent Doctors",
				value: (s) => s.absent
			},
			{
				label: "Attendance Percentage",
				value: (s) => `${s.rate}%`
			}
		], rows);
		toast("Attendance report exported.", "info");
	};
	const session = summary.find((s) => s.id === selectedId) || sessions.find((s) => s.id === selectedId);
	if (session) {
		const people = registrations.filter((r) => r.sessionId === session.id && r.status === "Approved").map((r) => {
			const rec = attendance.find((a) => a.sessionId === session.id && a.doctorId === r.doctorId);
			return {
				id: r.doctorId,
				doctor: look.doctor[r.doctorId],
				status: rec?.status || "Not marked",
				source: rec?.source || "—"
			};
		}).filter((p) => p.doctor && matches(q, p.doctor.name, p.doctor.email, p.doctor.specialization));
		const allIds = registrations.filter((r) => r.sessionId === session.id && r.status === "Approved").map((r) => r.doctorId);
		const present = people.filter((p) => p.status === "Present").length;
		const absent = people.filter((p) => p.status === "Absent").length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setSelectedId(null),
				className: "mb-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					name: "chevronLeft",
					size: 16
				}), " Back to attendance history"]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHeader, {
				title: session.title,
				subtitle: `${fmtDate(session.date)} · ${session.speaker}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					icon: "download",
					onClick: () => setImporting(true),
					children: "Import Google Meet Attendance"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					icon: "file",
					onClick: () => {
						downloadCSV(`attendance-${session.id}-${today()}.csv`, [
							{
								label: "Doctor Name",
								value: (p) => p.doctor.name
							},
							{
								label: "Email",
								value: (p) => p.doctor.email
							},
							{
								label: "Specialization",
								value: (p) => p.doctor.specialization
							},
							{
								label: "Attendance",
								value: (p) => p.status
							},
							{
								label: "Source",
								value: (p) => p.source
							}
						], people);
						toast("Session attendance exported.", "info");
					},
					children: "Export"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-2 gap-4 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: "users",
						label: "Registered Doctors",
						value: allIds.length
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: "checkCircle",
						label: "Attended",
						value: present,
						tone: "emerald"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: "x",
						label: "Absent",
						value: absent,
						tone: "warning"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: "activity",
						label: "Attendance",
						value: `${pct(present, allIds.length)}%`,
						tone: "navy"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				className: "mt-6",
				padded: false,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
						value: q,
						onChange: setQ,
						placeholder: "Search doctors",
						className: "sm:w-72"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "success",
						size: "sm",
						icon: "check",
						disabled: !allIds.length,
						onClick: () => {
							allIds.forEach((id) => markAttendance(session.id, id, "Present"));
							toast("All doctors marked present.");
						},
						children: "Mark all present"
					})]
				}), people.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: people.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-col gap-3 border-b border-border px-5 py-3 last:border-0 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: p.doctor.name,
							src: p.doctor.avatar,
							size: "sm"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-semibold text-foreground",
								children: p.doctor.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate text-xs text-muted-foreground",
								children: [
									p.doctor.specialization,
									" · ",
									p.source === "—" ? "Not yet marked" : `Marked: ${p.source}`
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: p.status }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: p.status === "Present" ? "success" : "outline",
								"aria-pressed": p.status === "Present",
								onClick: () => markAttendance(session.id, p.id, "Present"),
								children: "Present"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: p.status === "Absent" ? "danger" : "outline",
								"aria-pressed": p.status === "Absent",
								onClick: () => markAttendance(session.id, p.id, "Absent"),
								children: "Absent"
							})
						]
					})]
				}, p.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: "users",
					title: "No approved doctors to show",
					text: "Attendance can be marked once registrations for this session are approved."
				})]
			}),
			importing && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImportModal, {
				session,
				doctorIds: allIds,
				onClose: () => setImporting(false)
			})
		] });
	}
	const rows = summary.filter((s) => filter === "All" || s.id === filter);
	const columns = [
		{
			key: "title",
			label: "Session Name",
			sort: (s) => s.title,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: () => setSelectedId(s.id),
				className: "block max-w-72 truncate text-left font-semibold text-foreground hover:text-primary",
				children: s.title
			})
		},
		{
			key: "date",
			label: "Session Date",
			sort: (s) => s.date,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: fmtDate(s.date)
			})
		},
		{
			key: "registered",
			label: "Registered",
			sort: (s) => s.registered
		},
		{
			key: "attended",
			label: "Attended",
			sort: (s) => s.attended
		},
		{
			key: "absent",
			label: "Absent",
			sort: (s) => s.absent
		},
		{
			key: "rate",
			label: "Attendance %",
			sort: (s) => s.rate,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-2 w-20 overflow-hidden rounded-full bg-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-full bg-emerald",
						style: { width: `${s.rate}%` }
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "font-bold text-navy",
					children: [s.rate, "%"]
				})]
			})
		},
		{
			key: "actions",
			label: "Actions",
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				size: "sm",
				variant: "outline",
				icon: "edit",
				onClick: () => setSelectedId(s.id),
				children: "Mark attendance"
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Attendance Management",
		subtitle: "Track who attended each session and correct attendance by hand.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			icon: "download",
			onClick: exportSummary,
			children: "Export Attendance Report"
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		padded: false,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "border-b border-border p-4 sm:max-w-sm",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
				label: "Filter attendance by session",
				value: filter,
				onChange: setFilter,
				options: [{
					value: "All",
					label: "All sessions"
				}, ...summary.map((s) => ({
					value: s.id,
					label: s.title
				}))]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			columns,
			rows,
			minWidth: "min-w-[900px]",
			empty: {
				icon: "clipboard",
				title: "No attendance to show",
				text: "Sessions appear here once they have approved registrations."
			}
		}, filter)]
	})] });
}
var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
var URL_RE = /^https?:\/\/\S+$/i;
function FormModal({ title, fields, initial, onSubmit, onClose, submitLabel = "Save", derive, size = "md", note }) {
	const [values, setValues] = (0, import_react.useState)(initial);
	const [errors, setErrors] = (0, import_react.useState)({});
	const [uploading, setUploading] = (0, import_react.useState)(false);
	const set = (name, value) => {
		setValues((v) => {
			const next = {
				...v,
				[name]: value
			};
			return derive ? derive(next, name) : next;
		});
		setErrors((e) => ({
			...e,
			[name]: void 0
		}));
	};
	const shown = fields.filter((f) => !f.showIf || f.showIf(values));
	const submit = (e) => {
		e.preventDefault();
		const errs = {};
		shown.forEach((f) => {
			const v = values[f.name];
			const emptyValue = v === void 0 || v === null || String(v).trim() === "" || Array.isArray(v) && !v.length;
			if (f.required && emptyValue) errs[f.name] = `${f.label} is required.`;
			else if (!emptyValue && f.type === "email" && !EMAIL.test(v)) errs[f.name] = "Enter a valid email address.";
			else if (!emptyValue && f.type === "url" && !URL_RE.test(v)) errs[f.name] = "Enter a full link starting with http:// or https://";
			else if (!emptyValue && f.type === "number" && Number(v) < (f.min ?? 0)) errs[f.name] = `Must be at least ${f.min ?? 0}.`;
			else if (f.validate) {
				const msg = f.validate(v, values);
				if (msg) errs[f.name] = msg;
			}
		});
		setErrors(errs);
		if (Object.keys(errs).length) return;
		onSubmit(values);
	};
	const onFile = (f, file) => {
		if (!file) return;
		setUploading(true);
		setTimeout(() => {
			setValues((v) => ({
				...v,
				[f.name]: file.name,
				fileUrl: URL.createObjectURL(file),
				fileType: (file.name.split(".").pop() || "FILE").toUpperCase().slice(0, 4)
			}));
			setUploading(false);
		}, 900);
	};
	const control = (f) => {
		const id = `f-${f.name}`;
		const v = values[f.name] ?? "";
		const common = {
			id,
			"aria-invalid": Boolean(errors[f.name]),
			className: `${inputClass} ${errors[f.name] ? "border-destructive" : ""}`
		};
		switch (f.type) {
			case "textarea": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
				...common,
				rows: 3,
				value: v,
				placeholder: f.placeholder,
				onChange: (e) => set(f.name, e.target.value)
			});
			case "select": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
				...common,
				value: v,
				onChange: (e) => set(f.name, e.target.value),
				children: [!f.required || v === "" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
					value: "",
					children: f.placeholder || "Select…"
				}) : null, f.options.map((o) => {
					const opt = typeof o === "string" ? {
						value: o,
						label: o
					} : o;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
						value: opt.value,
						children: opt.label
					}, opt.value);
				})]
			});
			case "toggle": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex h-11 items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
					checked: Boolean(values[f.name]),
					onChange: (val) => set(f.name, val),
					label: f.label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-sm text-muted-foreground",
					children: values[f.name] ? "On" : "Off"
				})]
			});
			case "file": return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
					htmlFor: id,
					className: "flex cursor-pointer items-center gap-3 rounded-lg border border-dashed border-border bg-muted/50 px-4 py-4 text-sm hover:border-primary",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "upload",
							size: 18,
							className: "text-primary"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 flex-1 truncate text-foreground",
							children: uploading ? "Uploading (simulated)…" : v || "Choose a file from your device"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "shrink-0 font-semibold text-primary",
							children: "Browse"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					id,
					type: "file",
					className: "sr-only",
					onChange: (e) => onFile(f, e.target.files?.[0])
				}),
				uploading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-2 h-1.5 overflow-hidden rounded-full bg-muted",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-full w-2/3 animate-pulse rounded-full bg-primary" })
				})
			] });
			case "multiselect": return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-h-44 space-y-1 overflow-y-auto rounded-lg border border-border p-2",
				children: f.options.map((o) => {
					const checked = (values[f.name] || []).includes(o.value);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm hover:bg-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "checkbox",
							className: "size-4 accent-primary",
							checked,
							onChange: () => set(f.name, checked ? values[f.name].filter((x) => x !== o.value) : [...values[f.name] || [], o.value])
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "min-w-0 truncate",
							children: o.label
						})]
					}, o.value);
				})
			});
			default: return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				...common,
				type: f.type || "text",
				value: v,
				min: f.min,
				placeholder: f.placeholder,
				onChange: (e) => set(f.name, e.target.value)
			});
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title,
		size,
		onClose,
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			onClick: onClose,
			children: "Cancel"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "submit",
			form: "mx-form",
			disabled: uploading,
			children: submitLabel
		})] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			id: "mx-form",
			onSubmit: submit,
			noValidate: true,
			className: "grid gap-4 sm:grid-cols-2",
			children: [note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "sm:col-span-2",
				children: note
			}), shown.map((f) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: f.full || f.type === "textarea" || f.type === "multiselect" || f.type === "file" ? "sm:col-span-2" : "",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						htmlFor: `f-${f.name}`,
						className: "mb-1.5 block text-sm font-semibold text-foreground",
						children: [f.label, f.required && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-destructive",
							children: " *"
						})]
					}),
					control(f),
					f.hint && !errors[f.name] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs text-muted-foreground",
						children: f.hint
					}),
					errors[f.name] && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 text-xs font-medium text-destructive",
						role: "alert",
						children: errors[f.name]
					})
				]
			}, f.name))]
		})
	});
}
var emptySession = (settings, date) => ({
	title: "",
	specialty: "",
	description: "",
	educatorId: "",
	speaker: "",
	speakerDesignation: "",
	speakerImage: "",
	date: date || dayOffset(7),
	startTime: "18:00",
	endTime: "19:00",
	duration: Number(settings.defaultDuration) || 60,
	maxParticipants: Number(settings.defaultMaxParticipants) || 100,
	thumbnail: "",
	meetUrl: "",
	registrationDeadline: "",
	status: "Draft",
	featured: false
});
function SessionFormModal({ session, onClose }) {
	const { educators, save, log, toast } = useApp();
	const fields = [
		{
			name: "title",
			label: "Session Title",
			required: true,
			full: true,
			placeholder: "e.g. Hypertension: 2026 Guideline Update"
		},
		{
			name: "specialty",
			label: "Medical Specialty",
			type: "select",
			options: SPECIALTIES,
			required: true
		},
		{
			name: "educatorId",
			label: "Pick an Educator (optional)",
			type: "select",
			options: educators.map((e) => ({
				value: e.id,
				label: e.name
			})),
			placeholder: "Enter speaker manually",
			hint: "Fills in the speaker details below."
		},
		{
			name: "description",
			label: "Session Description",
			type: "textarea",
			required: true
		},
		{
			name: "speaker",
			label: "Speaker / Doctor Name",
			required: true
		},
		{
			name: "speakerDesignation",
			label: "Speaker Designation"
		},
		{
			name: "speakerImage",
			label: "Speaker Profile Image URL",
			type: "url",
			full: true,
			placeholder: "https://…"
		},
		{
			name: "date",
			label: "Session Date",
			type: "date",
			required: true
		},
		{
			name: "registrationDeadline",
			label: "Registration Deadline",
			type: "date",
			validate: (v, all) => v && all.date && v > all.date ? "The deadline cannot be after the session date." : ""
		},
		{
			name: "startTime",
			label: "Start Time",
			type: "time",
			required: true
		},
		{
			name: "endTime",
			label: "End Time",
			type: "time",
			required: true,
			validate: (v, all) => minutesBetween(all.startTime, v) <= 0 ? "End time must be after the start time." : ""
		},
		{
			name: "duration",
			label: "Session Duration (minutes)",
			type: "number",
			min: 1,
			required: true,
			hint: "Calculated from the start and end time."
		},
		{
			name: "maxParticipants",
			label: "Maximum Participants",
			type: "number",
			min: 1,
			required: true
		},
		{
			name: "thumbnail",
			label: "Session Thumbnail URL",
			type: "url",
			full: true,
			placeholder: "https://…"
		},
		{
			name: "meetUrl",
			label: "Google Meet URL",
			type: "url",
			full: true,
			placeholder: "https://meet.google.com/…",
			hint: "Paste a link, or generate a demo link from the Google Meet page."
		},
		{
			name: "status",
			label: "Session Status",
			type: "select",
			options: SESSION_STATUSES,
			required: true
		},
		{
			name: "featured",
			label: "Featured Session",
			type: "toggle"
		}
	];
	const derive = (next, changed) => {
		if (changed === "startTime" || changed === "endTime") {
			const mins = minutesBetween(next.startTime, next.endTime);
			if (mins > 0) next.duration = mins;
		}
		if (changed === "educatorId" && next.educatorId) {
			const e = educators.find((x) => x.id === next.educatorId);
			if (e) Object.assign(next, {
				speaker: e.name,
				speakerDesignation: e.designation,
				speakerImage: e.image
			});
		}
		return next;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
		title: session.id ? "Edit Session" : "Add New Session",
		size: "lg",
		fields,
		initial: session,
		derive,
		submitLabel: session.id ? "Save changes" : "Create Session",
		onClose,
		onSubmit: (v) => {
			save("sessions", {
				...v,
				duration: Number(v.duration),
				maxParticipants: Number(v.maxParticipants)
			}, "s");
			log(`${v.id ? "Updated" : "Created"} the session “${v.title}”`);
			toast(v.id ? "Session updated." : "Session created.");
			onClose();
		}
	});
}
function Sessions() {
	const { sessions, registrations, settings, params, patch, remove, confirm, toast, log, navigate } = useApp();
	const [form, setForm] = (0, import_react.useState)(params.create ? emptySession(settings) : null);
	const [q, setQ] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("All");
	const [specialty, setSpecialty] = (0, import_react.useState)("All");
	const [sort, setSort] = (0, import_react.useState)("date-desc");
	const rows = sessions.filter((s) => matches(q, s.title, s.speaker, s.specialty) && (status === "All" || s.status === status) && (specialty === "All" || s.specialty === specialty)).sort((a, b) => {
		if (sort === "title") return a.title.localeCompare(b.title);
		const r = (a.date + a.startTime).localeCompare(b.date + b.startTime);
		return sort === "date-asc" ? r : -r;
	});
	const copy = async (s) => {
		if (!s.meetUrl) return toast("This session has no meeting link yet.", "error");
		toast(await copyText(s.meetUrl) ? "Meeting link copied." : "Could not copy the link.", "info");
	};
	const togglePublish = (s) => {
		const next = s.status === "Draft" ? "Published" : "Draft";
		patch("sessions", s.id, { status: next });
		log(`${next === "Published" ? "Published" : "Unpublished"} the session “${s.title}”`);
		toast(next === "Published" ? "Session published. Doctors can now see it." : "Session unpublished and hidden from doctors.");
	};
	const columns = [
		{
			key: "title",
			label: "Session",
			sort: (s) => s.title,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
					src: s.thumbnail,
					alt: "",
					className: "h-12 w-16 shrink-0 rounded-lg"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex max-w-64 items-center gap-1.5 font-semibold text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: s.title
						}), s.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "star",
							size: 14,
							className: "text-warning"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: s.specialty
					})]
				})]
			})
		},
		{
			key: "speaker",
			label: "Speaker",
			sort: (s) => s.speaker,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: s.speaker
			})
		},
		{
			key: "date",
			label: "Date & Time",
			sort: (s) => s.date + s.startTime,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "whitespace-nowrap",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-medium text-foreground",
					children: fmtDate(s.date)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						fmtTime(s.startTime),
						" · ",
						fmtDuration(s.duration)
					]
				})]
			})
		},
		{
			key: "seats",
			label: "Seats",
			sort: (s) => registrations.filter((r) => r.sessionId === s.id && holdsSeat(r)).length,
			render: (s) => `${registrations.filter((r) => r.sessionId === s.id && holdsSeat(r)).length} / ${s.maxParticipants}`
		},
		{
			key: "status",
			label: "Status",
			sort: (s) => s.status,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status })
		},
		{
			key: "actions",
			label: "Actions",
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "edit",
						label: `Edit ${s.title}`,
						tone: "primary",
						onClick: () => setForm(s)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: s.status === "Draft" ? "eye" : "eyeOff",
						label: s.status === "Draft" ? `Publish ${s.title}` : `Unpublish ${s.title}`,
						onClick: () => togglePublish(s)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "users",
						label: `View registrations for ${s.title}`,
						onClick: () => navigate("registrations", { sessionId: s.id })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "clipboard",
						label: `View attendance for ${s.title}`,
						onClick: () => navigate("attendance", { sessionId: s.id })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "link",
						label: `Copy meeting link for ${s.title}`,
						onClick: () => copy(s)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "trash",
						tone: "danger",
						label: `Delete ${s.title}`,
						onClick: () => confirm({
							title: "Delete this session?",
							danger: true,
							confirmLabel: "Delete session",
							message: `“${s.title}” and its registrations and attendance records will be removed.`,
							onConfirm: () => {
								remove("sessions", s.id);
								log(`Deleted the session “${s.title}”`);
								toast("Session deleted.");
							}
						})
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHeader, {
			title: "Live Sessions",
			subtitle: "Create, schedule and publish live medical education sessions.",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				icon: "video",
				onClick: () => navigate("meet"),
				children: "Google Meet"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "plus",
				onClick: () => setForm(emptySession(settings)),
				children: "Add New Session"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			padded: false,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 border-b border-border p-4 sm:grid-cols-2 lg:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
						value: q,
						onChange: setQ,
						placeholder: "Search sessions or speakers"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by status",
						value: status,
						onChange: setStatus,
						options: [{
							value: "All",
							label: "All statuses"
						}, ...SESSION_STATUSES]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by specialty",
						value: specialty,
						onChange: setSpecialty,
						options: [{
							value: "All",
							label: "All specialties"
						}, ...SPECIALTIES]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Sort sessions",
						value: sort,
						onChange: setSort,
						options: [
							{
								value: "date-desc",
								label: "Date: newest first"
							},
							{
								value: "date-asc",
								label: "Date: oldest first"
							},
							{
								value: "title",
								label: "Title: A to Z"
							}
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				columns,
				rows,
				pageSize: 6,
				minWidth: "min-w-[980px]",
				empty: {
					icon: "video",
					title: "No sessions match",
					text: "Try a different search or filter, or add a new session."
				}
			}, `${q}${status}${specialty}${sort}`)]
		}),
		form && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionFormModal, {
			session: form,
			onClose: () => setForm(null)
		})
	] });
}
var WEEKDAYS = [
	"Sun",
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat"
];
var addDays = (iso, n) => {
	const d = parseISO(iso);
	d.setDate(d.getDate() + n);
	return toISO(d);
};
function Chip({ session, onClick }) {
	const tone = statusTone(session.status);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick,
		title: `${session.title} (${session.status})`,
		className: `flex w-full items-center gap-1.5 rounded-md px-1.5 py-1 text-left text-[11px] font-semibold text-foreground ${toneBg(tone)}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-1.5 shrink-0 rounded-full ${toneDot(tone)}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "truncate",
			children: [
				fmtTime(session.startTime),
				" ",
				session.title
			]
		})]
	});
}
function Calendar() {
	const { sessions, settings } = useApp();
	const [mode, setMode] = (0, import_react.useState)("Month");
	const [cursor, setCursor] = (0, import_react.useState)(today());
	const [selected, setSelected] = (0, import_react.useState)(today());
	const [form, setForm] = (0, import_react.useState)(null);
	const byDate = sessions.reduce((acc, s) => {
		(acc[s.date] ||= []).push(s);
		return acc;
	}, {});
	Object.values(byDate).forEach((list) => list.sort((a, b) => a.startTime.localeCompare(b.startTime)));
	const cur = parseISO(cursor);
	const shift = (dir) => {
		if (mode === "Month") setCursor(toISO(new Date(cur.getFullYear(), cur.getMonth() + dir, 1)));
		else {
			const next = addDays(cursor, dir * (mode === "Week" ? 7 : 1));
			setCursor(next);
			if (mode === "Day") setSelected(next);
		}
	};
	const pick = (iso) => {
		setSelected(iso);
		setCursor(iso);
	};
	const monthStart = new Date(cur.getFullYear(), cur.getMonth(), 1);
	const gridStart = addDays(toISO(monthStart), -monthStart.getDay());
	const monthCells = Array.from({ length: 42 }, (_, i) => addDays(gridStart, i));
	const weekStart = addDays(cursor, -cur.getDay());
	const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
	const heading = mode === "Month" ? cur.toLocaleDateString("en-IN", {
		month: "long",
		year: "numeric"
	}) : mode === "Week" ? `${fmtDate(weekDays[0])} – ${fmtDate(weekDays[6])}` : cur.toLocaleDateString("en-IN", {
		weekday: "long",
		day: "numeric",
		month: "long",
		year: "numeric"
	});
	const selectedSessions = byDate[selected] || [];
	const dayList = byDate[cursor] || [];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Session Calendar",
			subtitle: "See every session by month, week or day.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "plus",
				onClick: () => setForm(emptySession(settings, selected)),
				children: "Create session"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				padded: false,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
									icon: "chevronLeft",
									label: `Previous ${mode.toLowerCase()}`,
									onClick: () => shift(-1)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
									icon: "chevronRight",
									label: `Next ${mode.toLowerCase()}`,
									onClick: () => shift(1)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "ml-2 min-w-0 truncate text-base font-bold text-navy",
									children: heading
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								onClick: () => pick(today()),
								children: "Today"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
								tabs: [
									"Month",
									"Week",
									"Day"
								],
								value: mode,
								onChange: setMode
							})]
						})]
					}),
					mode === "Month" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-7 border-b border-border bg-muted/60 text-center text-xs font-semibold text-muted-foreground uppercase",
						children: WEEKDAYS.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "py-2",
							children: d
						}, d))
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-7",
						children: monthCells.map((iso) => {
							const inMonth = parseISO(iso).getMonth() === cur.getMonth();
							const list = byDate[iso] || [];
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `min-h-16 border-r border-b border-border p-1 last:border-r-0 sm:min-h-24 sm:p-1.5 ${iso === selected ? "bg-primary/5" : ""} ${inMonth ? "" : "bg-muted/40"}`,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setSelected(iso),
										"aria-label": `${fmtDate(iso)}, ${list.length} session${list.length === 1 ? "" : "s"}`,
										"aria-pressed": iso === selected,
										className: `flex size-7 items-center justify-center rounded-full text-xs font-bold ${iso === today() ? "bg-primary text-primary-foreground" : inMonth ? "text-foreground hover:bg-muted" : "text-muted-foreground"}`,
										children: Number(iso.slice(8))
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "mt-1 hidden space-y-1 sm:block",
										children: [list.slice(0, 2).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
											session: s,
											onClick: () => setSelected(iso)
										}, s.id)), list.length > 2 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "px-1 text-[11px] font-semibold text-muted-foreground",
											children: [
												"+",
												list.length - 2,
												" more"
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 flex flex-wrap gap-1 sm:hidden",
										children: list.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-2 rounded-full ${toneDot(statusTone(s.status))}` }, s.id))
									})
								]
							}, iso);
						})
					})] }),
					mode === "Week" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid divide-y divide-border md:grid-cols-7 md:divide-x md:divide-y-0",
						children: weekDays.map((iso) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `min-h-20 p-2 md:min-h-72 ${iso === selected ? "bg-primary/5" : ""}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => setSelected(iso),
								"aria-pressed": iso === selected,
								className: "mb-2 flex w-full items-center gap-2 text-left md:flex-col md:items-start md:gap-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold text-muted-foreground uppercase",
									children: WEEKDAYS[parseISO(iso).getDay()]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `flex size-7 items-center justify-center rounded-full text-sm font-bold ${iso === today() ? "bg-primary text-primary-foreground" : "text-navy"}`,
									children: Number(iso.slice(8))
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "space-y-1",
								children: (byDate[iso] || []).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Chip, {
									session: s,
									onClick: () => setSelected(iso)
								}, s.id))
							})]
						}, iso))
					}),
					mode === "Day" && (dayList.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: dayList.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex flex-col gap-3 border-b border-border px-5 py-4 last:border-0 sm:flex-row sm:items-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "w-28 shrink-0",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-navy",
									children: fmtTime(s.startTime)
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: ["to ", fmtTime(s.endTime)]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-foreground",
									children: s.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm text-muted-foreground",
									children: [
										s.specialty,
										" · ",
										s.speaker,
										" · ",
										fmtDuration(s.duration)
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									icon: "edit",
									onClick: () => setForm(s),
									children: "Edit"
								})]
							})
						]
					}, s.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						icon: "calendar",
						title: "No sessions on this day",
						action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							icon: "plus",
							onClick: () => setForm(emptySession(settings, cursor)),
							children: "Create session"
						})
					})),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-wrap gap-x-4 gap-y-2 border-t border-border px-4 py-3",
						children: SESSION_STATUSES.map((st) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-1.5 text-xs font-medium text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `size-2 rounded-full ${toneDot(statusTone(st))}` }), st]
						}, st))
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: fmtDate(selected),
				padded: false,
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "sm",
					icon: "plus",
					onClick: () => setForm(emptySession(settings, selected)),
					children: "Add"
				}),
				children: selectedSessions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: selectedSessions.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "border-b border-border p-5 last:border-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "min-w-0 font-semibold text-foreground",
								children: s.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: [
								fmtTime(s.startTime),
								" – ",
								fmtTime(s.endTime),
								" · ",
								s.specialty
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground",
							children: s.speaker
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							icon: "edit",
							className: "mt-3",
							onClick: () => setForm(s),
							children: "Edit session"
						})
					]
				}, s.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: "calendar",
					title: "Nothing scheduled",
					text: "Select another date or create a session for this day."
				})
			})]
		}),
		form && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionFormModal, {
			session: form,
			onClose: () => setForm(null)
		})
	] });
}
function ContentManagement() {
	const { content, setContent, sessions, recordings, patch, log, toast } = useApp();
	const [form, setForm] = (0, import_react.useState)(content);
	const [errors, setErrors] = (0, import_react.useState)({});
	const update = (key, value) => {
		setForm((f) => ({
			...f,
			[key]: value
		}));
		setErrors((e) => ({
			...e,
			[key]: void 0
		}));
	};
	const handleSave = (e) => {
		e.preventDefault();
		const errs = {};
		if (!form.welcomeBanner.trim()) errs.welcomeBanner = "Welcome banner is required.";
		if (!form.heading.trim()) errs.heading = "Homepage heading is required.";
		if (!form.description.trim()) errs.description = "Homepage description is required.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail.trim())) errs.contactEmail = "Enter a valid contact email.";
		if (!form.footer.trim()) errs.footer = "Footer text is required.";
		setErrors(errs);
		if (Object.keys(errs).length) return;
		setContent(form);
		log("Updated Doctor Portal website content and banners");
		toast("Website content updated. Changes are now live in the Doctor Portal.");
	};
	const resetDefaults = () => {
		const defaults = buildContent();
		setForm(defaults);
		setContent(defaults);
		log("Restored default Doctor Portal website content");
		toast("Content reset to defaults.", "info");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHeader, {
		title: "Website / Content Management",
		subtitle: "Control banners, headings, featured showcases and contact details shown across the Doctor Portal.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			icon: "refresh",
			onClick: resetDefaults,
			children: "Reset Defaults"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "submit",
			form: "content-form",
			icon: "check",
			children: "Publish Changes"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
			id: "content-form",
			onSubmit: handleSave,
			className: "space-y-6",
			noValidate: true,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Doctor Portal Hero & Banner",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "c-banner",
									className: "mb-1.5 block text-sm font-semibold text-foreground",
									children: "Welcome Banner"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "c-banner",
									className: inputClass,
									value: form.welcomeBanner,
									onChange: (e) => update("welcomeBanner", e.target.value)
								}),
								errors.welcomeBanner && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.welcomeBanner
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "c-heading",
									className: "mb-1.5 block text-sm font-semibold text-foreground",
									children: "Homepage Heading"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "c-heading",
									className: inputClass,
									value: form.heading,
									onChange: (e) => update("heading", e.target.value)
								}),
								errors.heading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.heading
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "c-desc",
									className: "mb-1.5 block text-sm font-semibold text-foreground",
									children: "Homepage Description"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									id: "c-desc",
									rows: 3,
									className: inputClass,
									value: form.description,
									onChange: (e) => update("description", e.target.value)
								}),
								errors.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.description
								})
							] })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "Announcement Banner",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-4 border-b border-border pb-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm font-semibold text-foreground",
							children: "Show Announcement Bar"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "Displays a top highlight notice on the Doctor Portal dashboard."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
							checked: form.announcementEnabled,
							onChange: (val) => update("announcementEnabled", val),
							label: "Show announcement banner"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "c-ann",
							className: "mb-1.5 block text-sm font-semibold text-foreground",
							children: "Announcement Message"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							id: "c-ann",
							rows: 2,
							className: inputClass,
							value: form.announcement,
							onChange: (e) => update("announcement", e.target.value)
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Contact Information & Footer",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "c-email",
									className: "mb-1.5 block text-sm font-semibold text-foreground",
									children: "Support Email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "c-email",
									type: "email",
									className: inputClass,
									value: form.contactEmail,
									onChange: (e) => update("contactEmail", e.target.value)
								}),
								errors.contactEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.contactEmail
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "c-phone",
								className: "mb-1.5 block text-sm font-semibold text-foreground",
								children: "Contact Number"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "c-phone",
								className: inputClass,
								value: form.contactPhone,
								onChange: (e) => update("contactPhone", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "c-addr",
									className: "mb-1.5 block text-sm font-semibold text-foreground",
									children: "Location / Address"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "c-addr",
									className: inputClass,
									value: form.contactAddress,
									onChange: (e) => update("contactAddress", e.target.value)
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "c-footer",
										className: "mb-1.5 block text-sm font-semibold text-foreground",
										children: "Footer Content"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "c-footer",
										className: inputClass,
										value: form.footer,
										onChange: (e) => update("footer", e.target.value)
									}),
									errors.footer && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs font-medium text-destructive",
										children: errors.footer
									})
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-6 lg:grid-cols-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Featured Sessions",
						padded: false,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "max-h-80 divide-y divide-border overflow-y-auto",
							children: sessions.filter((s) => s.status !== "Cancelled").map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between gap-3 px-5 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-semibold text-foreground",
										children: s.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											s.specialty,
											" · ",
											fmtDate(s.date)
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										checked: Boolean(s.featured),
										label: `Feature ${s.title}`,
										onChange: (val) => {
											patch("sessions", s.id, { featured: val });
											toast(val ? "Session added to Featured." : "Session removed from Featured.", "info");
										}
									})]
								})]
							}, s.id))
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						title: "Featured Recordings",
						padded: false,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "max-h-80 divide-y divide-border overflow-y-auto",
							children: recordings.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center justify-between gap-3 px-5 py-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-semibold text-foreground",
										children: r.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											r.specialty,
											" · ",
											r.speaker
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex shrink-0 items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
										checked: Boolean(r.featured),
										label: `Feature ${r.title}`,
										onChange: (val) => {
											patch("recordings", r.id, { featured: val });
											toast(val ? "Recording added to Featured." : "Recording removed from Featured.", "info");
										}
									})]
								})]
							}, r.id))
						})
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-w-0 space-y-4",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Live Doctor Portal Preview",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [
						form.announcementEnabled && form.announcement && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2 rounded-xl border border-primary/25 bg-primary/10 px-3.5 py-2.5 text-xs font-medium text-navy",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "bell",
								size: 15,
								className: "mt-0.5 text-primary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 break-words",
								children: form.announcement
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "overflow-hidden rounded-2xl bg-navy p-5 text-navy-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex max-w-full items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										name: "graduationCap",
										size: 14
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-0 break-words",
										children: form.welcomeBanner || "Welcome banner"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 text-lg font-extrabold leading-snug break-words",
									children: form.heading || "Homepage Heading"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-xs leading-relaxed text-navy-foreground/80 break-words",
									children: form.description
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border bg-muted/40 p-4 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-bold text-navy uppercase",
									children: "Featured Showcase Counts"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-2 flex items-center justify-between text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Featured Sessions" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-foreground",
										children: sessions.filter((s) => s.featured).length
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-1 flex items-center justify-between text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Featured Recordings" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-bold text-foreground",
										children: recordings.filter((r) => r.featured).length
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-xl border border-border p-4 text-xs text-muted-foreground",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-semibold text-foreground",
									children: form.contactAddress
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1",
									children: [
										form.contactEmail,
										" · ",
										form.contactPhone
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 border-t border-border pt-2",
									children: form.footer
								})
							]
						})
					]
				})
			})
		})]
	})] });
}
var FIELDS$1 = [
	{
		name: "name",
		label: "Doctor Name",
		required: true,
		placeholder: "Dr. Full Name"
	},
	{
		name: "email",
		label: "Email",
		type: "email",
		required: true
	},
	{
		name: "phone",
		label: "Phone Number",
		required: true,
		validate: (v) => String(v).replace(/\D/g, "").length < 10 ? "Enter a valid phone number." : ""
	},
	{
		name: "regNo",
		label: "Medical Registration Number",
		required: true
	},
	{
		name: "specialization",
		label: "Specialization",
		type: "select",
		options: SPECIALTIES,
		required: true
	},
	{
		name: "city",
		label: "City",
		required: true
	},
	{
		name: "hospital",
		label: "Hospital / Clinic"
	},
	{
		name: "qualification",
		label: "Qualification"
	},
	{
		name: "avatar",
		label: "Profile Image URL",
		type: "url",
		full: true,
		placeholder: "https://…"
	},
	{
		name: "status",
		label: "Account Status",
		type: "select",
		options: ["Active", "Inactive"],
		required: true
	}
];
var EMPTY$4 = {
	name: "",
	email: "",
	phone: "",
	regNo: "",
	specialization: "",
	city: "",
	hospital: "",
	qualification: "",
	avatar: "",
	status: "Active"
};
function Detail({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs font-semibold tracking-wide text-muted-foreground uppercase",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-0.5 text-sm font-medium break-words text-foreground",
		children: value || "—"
	})] });
}
function SimpleList({ rows, empty }) {
	if (!rows.length) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
		className: "px-5 py-6 text-center text-sm text-muted-foreground",
		children: empty
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: rows.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-center justify-between gap-3 border-b border-border px-5 py-3 last:border-0",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
			className: "min-w-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate text-sm font-semibold text-foreground",
				children: r.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block truncate text-xs text-muted-foreground",
				children: r.sub
			})]
		}), r.status && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status })]
	}, r.id)) });
}
function DoctorProfile({ doctor, onBack, onEdit }) {
	const { registrations, attendance, watched, downloads, recordings, materials } = useApp();
	const look = useLookups();
	const regs = registrations.filter((r) => r.doctorId === doctor.id);
	const att = attendance.filter((a) => a.doctorId === doctor.id);
	const seen = watched.filter((w) => w.doctorId === doctor.id);
	const dl = downloads.filter((d) => d.doctorId === doctor.id);
	const attended = att.filter((a) => a.status === "Present");
	const minutes = attended.reduce((sum, a) => sum + (look.session[a.sessionId]?.duration || 0), 0) + seen.reduce((sum, w) => sum + (recordings.find((v) => v.id === w.recordingId)?.duration || 0), 0);
	const activity = [
		...regs.map((r) => ({
			id: r.id,
			date: r.date,
			text: `Registered for “${look.session[r.sessionId]?.title || "a session"}”`
		})),
		...seen.map((w) => ({
			id: w.id,
			date: w.date,
			text: `Watched “${recordings.find((v) => v.id === w.recordingId)?.title || "a recording"}”`
		})),
		...dl.map((d) => ({
			id: d.id,
			date: d.date,
			text: `Opened “${materials.find((m) => m.id === d.materialId)?.title || "a resource"}”`
		}))
	].sort((a, b) => b.date.localeCompare(a.date));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: onBack,
			className: "mb-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
				name: "chevronLeft",
				size: 16
			}), " Back to all doctors"]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-4 sm:flex-row sm:items-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
					name: doctor.name,
					src: doctor.avatar,
					size: "xl"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "text-2xl font-extrabold tracking-tight text-navy",
							children: doctor.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: doctor.status })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-1 text-sm text-muted-foreground",
						children: [
							doctor.specialization,
							" · ",
							doctor.hospital || doctor.city
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					icon: "edit",
					onClick: onEdit,
					children: "Edit Doctor"
				})
			]
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "calendar",
					label: "Registered Sessions",
					value: regs.length
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "checkCircle",
					label: "Sessions Attended",
					value: attended.length,
					tone: "emerald"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "playCircle",
					label: "Recordings Watched",
					value: seen.length,
					tone: "navy"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "clock",
					label: "Learning Time",
					value: fmtDuration(minutes)
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Personal Details",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Email",
								value: doctor.email
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Phone",
								value: doctor.phone
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "City",
								value: doctor.city
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Registered on",
								value: fmtDate(doctor.registrationDate)
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Professional Details",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Medical Registration No.",
								value: doctor.regNo
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Specialization",
								value: doctor.specialization
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Qualification",
								value: doctor.qualification
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Detail, {
								label: "Hospital / Clinic",
								value: doctor.hospital
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Registered Sessions",
					padded: false,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleList, {
						empty: "No session registrations yet.",
						rows: regs.map((r) => ({
							id: r.id,
							title: look.session[r.sessionId]?.title,
							sub: `Registered ${fmtDate(r.date)}`,
							status: r.status
						}))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Attendance History",
					padded: false,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleList, {
						empty: "No attendance has been recorded.",
						rows: att.map((a) => ({
							id: a.id,
							title: look.session[a.sessionId]?.title,
							sub: `${fmtDate(look.session[a.sessionId]?.date)} · ${a.source}`,
							status: a.status
						}))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Watched Recordings",
					padded: false,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleList, {
						empty: "No recordings watched yet.",
						rows: seen.map((w) => ({
							id: w.id,
							title: recordings.find((v) => v.id === w.recordingId)?.title,
							sub: `Watched ${fmtDate(w.date)}`
						}))
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Downloaded Learning Materials",
					padded: false,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleList, {
						empty: "No learning materials opened yet.",
						rows: dl.map((d) => ({
							id: d.id,
							title: materials.find((m) => m.id === d.materialId)?.title,
							sub: `Opened ${fmtDate(d.date)}`
						}))
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Learning Activity",
			className: "mt-6",
			padded: false,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SimpleList, {
				empty: "No learning activity yet.",
				rows: activity.slice(0, 10).map((a) => ({
					id: a.id,
					title: a.text,
					sub: fmtDate(a.date)
				}))
			})
		})
	] });
}
function Doctors() {
	const { doctors, attendance, params, save, patch, remove, confirm, toast, log } = useApp();
	const [profileId, setProfileId] = (0, import_react.useState)(params.doctorId || null);
	const [form, setForm] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [specialty, setSpecialty] = (0, import_react.useState)("All");
	const [status, setStatus] = (0, import_react.useState)("All");
	const attendedCount = (id) => attendance.filter((a) => a.doctorId === id && a.status === "Present").length;
	const rows = doctors.filter((d) => matches(q, d.name, d.email, d.city, d.regNo, d.phone) && (specialty === "All" || d.specialization === specialty) && (status === "All" || d.status === status));
	const profile = doctors.find((d) => d.id === profileId);
	const exportCSV = () => {
		downloadCSV(`medielixir-doctors-${today()}.csv`, [
			{
				label: "Doctor Name",
				value: (d) => d.name
			},
			{
				label: "Email",
				value: (d) => d.email
			},
			{
				label: "Phone Number",
				value: (d) => d.phone
			},
			{
				label: "Medical Registration Number",
				value: (d) => d.regNo
			},
			{
				label: "Specialization",
				value: (d) => d.specialization
			},
			{
				label: "City",
				value: (d) => d.city
			},
			{
				label: "Registration Date",
				value: (d) => d.registrationDate
			},
			{
				label: "Total Sessions Attended",
				value: (d) => attendedCount(d.id)
			},
			{
				label: "Account Status",
				value: (d) => d.status
			}
		], rows);
		toast(`Exported ${rows.length} doctors.`, "info");
	};
	const formModal = form && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
		title: form.id ? "Edit Doctor" : "Add Doctor",
		fields: [
			...FIELDS$1.slice(0, 1),
			{
				...FIELDS$1[1],
				validate: (v) => doctors.some((d) => d.id !== form.id && d.email.toLowerCase() === String(v).toLowerCase()) ? "Another doctor already uses this email." : ""
			},
			...FIELDS$1.slice(2)
		],
		initial: form,
		submitLabel: form.id ? "Save changes" : "Add Doctor",
		onClose: () => setForm(null),
		onSubmit: (v) => {
			save("doctors", v.id ? v : {
				...v,
				registrationDate: today()
			}, "d");
			log(`${v.id ? "Updated" : "Added"} doctor ${v.name}`);
			toast(v.id ? "Doctor details updated." : "Doctor added.");
			setForm(null);
		}
	});
	if (profile) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoctorProfile, {
		doctor: profile,
		onBack: () => setProfileId(null),
		onEdit: () => setForm(profile)
	}), formModal] });
	const columns = [
		{
			key: "name",
			label: "Doctor Name",
			sort: (d) => d.name,
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setProfileId(d.id),
				className: "flex items-center gap-3 text-left",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
					name: d.name,
					src: d.avatar,
					size: "sm"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold whitespace-nowrap text-foreground hover:text-primary",
					children: d.name
				})]
			})
		},
		{
			key: "email",
			label: "Email",
			sort: (d) => d.email
		},
		{
			key: "phone",
			label: "Phone Number",
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: d.phone
			})
		},
		{
			key: "regNo",
			label: "Registration No.",
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: d.regNo
			})
		},
		{
			key: "specialization",
			label: "Specialization",
			sort: (d) => d.specialization,
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: d.specialization
			})
		},
		{
			key: "city",
			label: "City",
			sort: (d) => d.city
		},
		{
			key: "registrationDate",
			label: "Registered",
			sort: (d) => d.registrationDate,
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: fmtDate(d.registrationDate)
			})
		},
		{
			key: "attended",
			label: "Sessions Attended",
			sort: (d) => attendedCount(d.id),
			render: (d) => attendedCount(d.id)
		},
		{
			key: "status",
			label: "Status",
			sort: (d) => d.status,
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: d.status })
		},
		{
			key: "actions",
			label: "Actions",
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "eye",
						label: `View profile of ${d.name}`,
						tone: "primary",
						onClick: () => setProfileId(d.id)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "edit",
						label: `Edit ${d.name}`,
						onClick: () => setForm(d)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: d.status === "Active" ? "lock" : "checkCircle",
						tone: d.status === "Active" ? "default" : "success",
						label: d.status === "Active" ? `Deactivate ${d.name}` : `Activate ${d.name}`,
						onClick: () => {
							const next = d.status === "Active" ? "Inactive" : "Active";
							patch("doctors", d.id, { status: next });
							log(`${next === "Active" ? "Activated" : "Deactivated"} the account of ${d.name}`);
							toast(`${d.name} is now ${next.toLowerCase()}.`);
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "trash",
						tone: "danger",
						label: `Delete ${d.name}`,
						onClick: () => confirm({
							title: "Delete this doctor?",
							danger: true,
							confirmLabel: "Delete doctor",
							message: `${d.name} and all their registrations, attendance and learning history will be removed.`,
							onConfirm: () => {
								remove("doctors", d.id);
								log(`Deleted doctor ${d.name}`);
								toast("Doctor deleted.");
							}
						})
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHeader, {
			title: "Doctor Management",
			subtitle: "Manage doctor accounts, profiles and account access.",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				icon: "download",
				onClick: exportCSV,
				children: "Export Doctor List"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "plus",
				onClick: () => setForm(EMPTY$4),
				children: "Add Doctor"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			padded: false,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 border-b border-border p-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
						value: q,
						onChange: setQ,
						placeholder: "Search by name, email, city or reg. no."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by specialization",
						value: specialty,
						onChange: setSpecialty,
						options: [{
							value: "All",
							label: "All specializations"
						}, ...SPECIALTIES]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by account status",
						value: status,
						onChange: setStatus,
						options: [
							{
								value: "All",
								label: "All account statuses"
							},
							"Active",
							"Inactive"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				columns,
				rows,
				minWidth: "min-w-[1280px]",
				empty: {
					icon: "users",
					title: "No doctors found",
					text: "Try a different search or filter.",
					action: null
				}
			}, `${q}${specialty}${status}`)]
		}),
		formModal
	] });
}
var FIELDS = [
	{
		name: "name",
		label: "Name",
		required: true
	},
	{
		name: "email",
		label: "Email",
		type: "email",
		required: true
	},
	{
		name: "designation",
		label: "Designation",
		required: true
	},
	{
		name: "specialization",
		label: "Medical Specialization",
		type: "select",
		options: SPECIALTIES,
		required: true
	},
	{
		name: "qualification",
		label: "Qualification",
		required: true
	},
	{
		name: "experience",
		label: "Experience",
		placeholder: "e.g. 15 years",
		required: true
	},
	{
		name: "image",
		label: "Profile Image URL",
		type: "url",
		full: true,
		placeholder: "https://…"
	},
	{
		name: "bio",
		label: "Biography",
		type: "textarea",
		required: true
	}
];
var EMPTY$3 = {
	name: "",
	email: "",
	designation: "",
	specialization: "",
	qualification: "",
	experience: "",
	image: "",
	bio: ""
};
function Educators() {
	const { educators, sessions, save, remove, confirm, toast, log } = useApp();
	const [form, setForm] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [specialty, setSpecialty] = (0, import_react.useState)("All");
	const rows = educators.filter((e) => matches(q, e.name, e.designation, e.email) && (specialty === "All" || e.specialization === specialty));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Educator Management",
			subtitle: "Speakers and faculty who teach on Medielixir.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "plus",
				onClick: () => setForm(EMPTY$3),
				children: "Add Educator"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-6 grid gap-3 sm:grid-cols-2 lg:max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
				value: q,
				onChange: setQ,
				placeholder: "Search educators"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
				label: "Filter by specialization",
				value: specialty,
				onChange: setSpecialty,
				options: [{
					value: "All",
					label: "All specializations"
				}, ...SPECIALTIES]
			})]
		}),
		rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 md:grid-cols-2 xl:grid-cols-3",
			children: rows.map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						name: e.name,
						src: e.image,
						size: "lg"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-base font-bold text-navy",
								children: e.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: e.designation
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
									tone: "primary",
									dot: false,
									children: e.specialization
								})
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground",
					children: e.bio
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-4 space-y-1.5 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "award",
								size: 15,
								className: "text-primary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", {
								className: "min-w-0 truncate",
								children: [
									e.qualification,
									" · ",
									e.experience
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "mail",
								size: 15,
								className: "text-primary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
								className: "min-w-0 truncate",
								children: e.email
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "video",
								size: 15,
								className: "text-primary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [sessions.filter((s) => s.educatorId === e.id).length, " sessions"] })]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex items-center justify-end gap-1 border-t border-border pt-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						icon: "edit",
						onClick: () => setForm(e),
						children: "Edit"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "trash",
						tone: "danger",
						label: `Delete ${e.name}`,
						onClick: () => confirm({
							title: "Delete this educator?",
							danger: true,
							confirmLabel: "Delete educator",
							message: `${e.name} will be removed from the educator list. Their sessions keep the speaker name.`,
							onConfirm: () => {
								remove("educators", e.id);
								log(`Deleted educator ${e.name}`);
								toast("Educator deleted.");
							}
						})
					})]
				})
			] }, e.id))
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: "award",
			title: "No educators found",
			text: "Add an educator or change the search."
		}) }),
		form && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
			title: form.id ? "Edit Educator" : "Add Educator",
			fields: FIELDS,
			initial: form,
			submitLabel: form.id ? "Save changes" : "Add Educator",
			onClose: () => setForm(null),
			onSubmit: (v) => {
				save("educators", v, "e");
				log(`${v.id ? "Updated" : "Added"} educator ${v.name}`);
				toast(v.id ? "Educator updated." : "Educator added.");
				setForm(null);
			}
		})
	] });
}
var EMPTY$2 = {
	title: "",
	description: "",
	category: "",
	fileName: "",
	fileUrl: "",
	fileType: "PDF",
	externalUrl: "",
	sessionId: "",
	publishDate: today(),
	access: "All Doctors",
	status: "Draft",
	downloads: 0
};
var materialUrl = (m) => m.fileUrl || m.externalUrl;
function Materials() {
	const { materials, sessions, downloads, save, patch, remove, confirm, toast, log } = useApp();
	const look = useLookups();
	const [form, setForm] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("All");
	const [status, setStatus] = (0, import_react.useState)("All");
	const fields = [
		{
			name: "title",
			label: "Resource Title",
			required: true,
			full: true
		},
		{
			name: "description",
			label: "Description",
			type: "textarea",
			required: true
		},
		{
			name: "category",
			label: "Category",
			type: "select",
			options: MATERIAL_CATEGORIES,
			required: true
		},
		{
			name: "sessionId",
			label: "Related Session",
			type: "select",
			options: sessions.map((s) => ({
				value: s.id,
				label: s.title
			})),
			placeholder: "None"
		},
		{
			name: "fileName",
			label: "Upload File",
			type: "file"
		},
		{
			name: "externalUrl",
			label: "External Resource URL",
			type: "url",
			full: true,
			placeholder: "https://…",
			validate: (v, all) => !v && !all.fileName ? "Choose a file or add a link to the resource." : ""
		},
		{
			name: "publishDate",
			label: "Publish Date",
			type: "date",
			required: true
		},
		{
			name: "access",
			label: "Access Permission",
			type: "select",
			options: ACCESS_LEVELS,
			required: true
		},
		{
			name: "status",
			label: "Status",
			type: "select",
			options: ["Published", "Draft"],
			required: true
		}
	];
	const rows = materials.filter((m) => matches(q, m.title, m.description) && (category === "All" || m.category === category) && (status === "All" || m.status === status));
	const uses = (m) => m.downloads + downloads.filter((d) => d.materialId === m.id).length;
	const columns = [
		{
			key: "title",
			label: "Resource",
			sort: (m) => m.title,
			render: (m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-extrabold text-primary",
					children: m.fileType
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-72 truncate font-semibold text-foreground",
						children: m.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "max-w-72 truncate text-xs text-muted-foreground",
						children: m.fileName || "External link"
					})]
				})]
			})
		},
		{
			key: "category",
			label: "Category",
			sort: (m) => m.category,
			render: (m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: m.category
			})
		},
		{
			key: "session",
			label: "Related Session",
			render: (m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block max-w-48 truncate",
				children: look.session[m.sessionId]?.title || "—"
			})
		},
		{
			key: "publishDate",
			label: "Publish Date",
			sort: (m) => m.publishDate,
			render: (m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: fmtDate(m.publishDate)
			})
		},
		{
			key: "uses",
			label: "Opens",
			sort: uses,
			render: uses
		},
		{
			key: "access",
			label: "Access",
			render: (m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: m.access
			})
		},
		{
			key: "status",
			label: "Status",
			sort: (m) => m.status,
			render: (m) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: m.status })
		},
		{
			key: "actions",
			label: "Actions",
			render: (m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "external",
						tone: "primary",
						label: `Open ${m.title}`,
						onClick: () => window.open(materialUrl(m), "_blank", "noopener")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "edit",
						label: `Edit ${m.title}`,
						onClick: () => setForm(m)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: m.status === "Published" ? "eyeOff" : "eye",
						label: m.status === "Published" ? `Unpublish ${m.title}` : `Publish ${m.title}`,
						onClick: () => {
							const next = m.status === "Published" ? "Draft" : "Published";
							patch("materials", m.id, { status: next });
							log(`${next === "Published" ? "Published" : "Unpublished"} the learning material “${m.title}”`);
							toast(next === "Published" ? "Resource published for doctors." : "Resource unpublished.");
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "trash",
						tone: "danger",
						label: `Delete ${m.title}`,
						onClick: () => confirm({
							title: "Delete this resource?",
							danger: true,
							confirmLabel: "Delete resource",
							message: `“${m.title}” will be removed from Learning Materials.`,
							onConfirm: () => {
								remove("materials", m.id);
								log(`Deleted the learning material “${m.title}”`);
								toast("Resource deleted.");
							}
						})
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Learning Materials",
			subtitle: "Guidelines, slides, papers and notes shared with doctors.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "plus",
				onClick: () => setForm(EMPTY$2),
				children: "Add Resource"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: MATERIAL_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setCategory(category === c ? "All" : c),
				"aria-pressed": category === c,
				className: `inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors ${category === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "file",
						size: 14
					}),
					c,
					" (",
					materials.filter((m) => m.category === c).length,
					")"
				]
			}, c))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			padded: false,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 border-b border-border p-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
						value: q,
						onChange: setQ,
						placeholder: "Search resources"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by category",
						value: category,
						onChange: setCategory,
						options: [{
							value: "All",
							label: "All categories"
						}, ...MATERIAL_CATEGORIES]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by status",
						value: status,
						onChange: setStatus,
						options: [
							{
								value: "All",
								label: "All statuses"
							},
							"Published",
							"Draft"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				columns,
				rows,
				minWidth: "min-w-[1080px]",
				empty: {
					icon: "book",
					title: "No resources found",
					text: "Add a resource or change the filters."
				}
			}, `${q}${category}${status}`)]
		}),
		form && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
			title: form.id ? "Edit Resource" : "Add Resource",
			size: "lg",
			fields,
			initial: form,
			note: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "File upload is simulated. The file you choose stays in this browser and is not sent to any server." }),
			submitLabel: form.id ? "Save changes" : "Add Resource",
			onClose: () => setForm(null),
			onSubmit: (v) => {
				save("materials", v, "m");
				log(`${v.id ? "Updated" : "Added"} the learning material “${v.title}”`);
				toast(v.id ? "Resource updated." : "Resource added.");
				setForm(null);
			}
		})
	] });
}
function Meet() {
	const { meet, setMeet, sessions, patch, toast, log } = useApp();
	const [busy, setBusy] = (0, import_react.useState)("");
	const [sessionId, setSessionId] = (0, import_react.useState)("");
	const connect = async () => {
		setBusy("connect");
		const res = meet.connected ? await disconnectGoogleAccount() : await connectGoogleAccount();
		setMeet((m) => ({
			...m,
			...res
		}));
		setBusy("");
		toast(res.connected ? "Google account connected (demo)." : "Google account disconnected.", "info");
	};
	const generate = async () => {
		setBusy("link");
		const lastLink = await createMeetLink();
		setMeet((m) => ({
			...m,
			lastLink
		}));
		setBusy("");
		toast("Demo meeting link created.", "info");
	};
	const copy = async (url) => toast(await copyText(url) ? "Meeting link copied." : "Could not copy the link.", "info");
	const linkToSession = () => {
		const s = sessions.find((x) => x.id === sessionId);
		if (!s) return;
		patch("sessions", s.id, { meetUrl: meet.lastLink });
		log(`Linked a demo Google Meet link to “${s.title}”`);
		toast("Meeting link added to the session.");
		setSessionId("");
	};
	const linked = sessions.filter((s) => s.meetUrl);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Google Meet Integration",
			subtitle: "Create meeting links and attach them to live sessions."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "This page simulates Google Meet. No Google account is contacted and no real meetings are created — links are samples in Google Meet's format. The screens are laid out so a real Google Workspace connection can be added later." }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				title: "Google Workspace Connection",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "video",
								size: 22
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-bold text-navy",
								children: "Google Workspace"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm text-muted-foreground",
								children: meet.connected ? meet.account : "No account connected"
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: meet.connected ? "Connected" : "Not connected" })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: meet.connected ? "outline" : "primary",
						icon: meet.connected ? "x" : "link",
						disabled: busy === "connect",
						onClick: connect,
						children: busy === "connect" ? "Please wait…" : meet.connected ? "Disconnect Google Account" : "Connect Google Account"
					}), meet.connected && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-xs text-muted-foreground",
						children: [
							"Connected ",
							fmtDate(meet.connectedAt.slice(0, 10)),
							" (simulated)"
						]
					})]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				title: "Create a Meeting Link",
				children: !meet.connected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: "lock",
					title: "Connect a Google account first",
					text: "Use the Connect button to simulate linking your Google Workspace account."
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						icon: "plus",
						disabled: busy === "link",
						onClick: generate,
						children: busy === "link" ? "Creating…" : "Create Google Meet Link"
					}), meet.lastLink && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mb-1.5 text-sm font-semibold text-foreground",
							children: ["Meeting URL ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-normal text-muted-foreground",
								children: "(demonstration link)"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 rounded-lg border border-border bg-muted/50 py-1 pr-1 pl-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 flex-1 truncate text-sm font-medium text-navy",
								children: meet.lastLink
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
								icon: "copy",
								label: "Copy Meeting URL",
								tone: "primary",
								onClick: () => copy(meet.lastLink)
							})]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								icon: "copy",
								onClick: () => copy(meet.lastLink),
								children: "Copy Meeting URL"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "navy",
								icon: "external",
								onClick: () => window.open(meet.lastLink, "_blank", "noopener"),
								children: "Launch Meeting"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "border-t border-border pt-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mb-1.5 text-sm font-semibold text-foreground",
								children: "Link Meeting to Session"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-col gap-2 sm:flex-row",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
									label: "Choose a session",
									value: sessionId,
									onChange: setSessionId,
									options: [{
										value: "",
										label: "Choose a session…"
									}, ...sessions.filter((s) => !["Completed", "Cancelled"].includes(s.status)).map((s) => ({
										value: s.id,
										label: s.title
									}))]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									icon: "link",
									disabled: !sessionId,
									onClick: linkToSession,
									children: "Link"
								})]
							})]
						})
					] })]
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Sessions with Meeting Links",
			className: "mt-6",
			padded: false,
			children: linked.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: linked.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex flex-col gap-3 border-b border-border px-5 py-4 last:border-0 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 flex-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "truncate font-semibold text-foreground",
						children: s.title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "truncate text-sm text-muted-foreground",
						children: [
							fmtDate(s.date),
							" · ",
							fmtTime(s.startTime),
							" · ",
							s.meetUrl
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex shrink-0 items-center gap-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							icon: "copy",
							label: `Copy link for ${s.title}`,
							onClick: () => copy(s.meetUrl)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							icon: "external",
							label: `Launch meeting for ${s.title}`,
							tone: "primary",
							onClick: () => window.open(s.meetUrl, "_blank", "noopener")
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
							icon: "x",
							tone: "danger",
							label: `Remove link from ${s.title}`,
							onClick: () => {
								patch("sessions", s.id, { meetUrl: "" });
								toast("Meeting link removed from the session.", "info");
							}
						})
					]
				})]
			}, s.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "link",
				title: "No sessions have a meeting link",
				text: "Create a link above and attach it to a session."
			})
		})
	] });
}
var EMPTY$1 = {
	title: "",
	message: "",
	type: "General Announcement",
	audience: "All Doctors",
	specialty: "",
	doctorIds: [],
	date: today(),
	status: "Sent",
	readBy: []
};
var audienceLabel = (n) => n.audience === "Specific Specialization" ? `${n.specialty} doctors` : n.audience === "Selected Doctors" ? `${n.doctorIds.length} selected doctor${n.doctorIds.length === 1 ? "" : "s"}` : n.audience;
function Notifications() {
	const { notifications, doctors, save, patch, remove, confirm, toast, log } = useApp();
	const [form, setForm] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [type, setType] = (0, import_react.useState)("All");
	const fields = [
		{
			name: "title",
			label: "Notification Title",
			required: true,
			full: true
		},
		{
			name: "message",
			label: "Message",
			type: "textarea",
			required: true
		},
		{
			name: "type",
			label: "Notification Type",
			type: "select",
			options: NOTIFICATION_TYPES,
			required: true
		},
		{
			name: "audience",
			label: "Target Audience",
			type: "select",
			options: AUDIENCES,
			required: true
		},
		{
			name: "specialty",
			label: "Specialization",
			type: "select",
			options: SPECIALTIES,
			required: true,
			showIf: (v) => v.audience === "Specific Specialization"
		},
		{
			name: "doctorIds",
			label: "Select Doctors",
			type: "multiselect",
			required: true,
			options: doctors.map((d) => ({
				value: d.id,
				label: `${d.name} — ${d.specialization}`
			})),
			showIf: (v) => v.audience === "Selected Doctors"
		},
		{
			name: "date",
			label: "Notification Date",
			type: "date",
			required: true
		},
		{
			name: "status",
			label: "Status",
			type: "select",
			options: [{
				value: "Sent",
				label: "Send now"
			}, {
				value: "Draft",
				label: "Save as draft"
			}],
			required: true
		}
	];
	const rows = notifications.filter((n) => matches(q, n.title, n.message) && (type === "All" || n.type === type)).sort((a, b) => b.date.localeCompare(a.date));
	const columns = [
		{
			key: "title",
			label: "Notification",
			sort: (n) => n.title,
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-80",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate font-semibold text-foreground",
					children: n.title
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "truncate text-xs text-muted-foreground",
					children: n.message
				})]
			})
		},
		{
			key: "type",
			label: "Type",
			sort: (n) => n.type,
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: n.type
			})
		},
		{
			key: "audience",
			label: "Target Audience",
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: audienceLabel(n)
			})
		},
		{
			key: "date",
			label: "Date",
			sort: (n) => n.date,
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: fmtDate(n.date)
			})
		},
		{
			key: "status",
			label: "Status",
			sort: (n) => n.status,
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: n.status })
		},
		{
			key: "actions",
			label: "Actions",
			render: (n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center",
				children: [
					n.status === "Draft" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "send",
						tone: "primary",
						label: `Send ${n.title}`,
						onClick: () => {
							patch("notifications", n.id, {
								status: "Sent",
								date: today()
							});
							log(`Sent the notification “${n.title}”`);
							toast("Notification sent to the Doctor Portal (simulated).");
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "edit",
						label: `Edit ${n.title}`,
						onClick: () => setForm(n)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "trash",
						tone: "danger",
						label: `Delete ${n.title}`,
						onClick: () => confirm({
							title: "Delete this notification?",
							danger: true,
							confirmLabel: "Delete",
							message: `“${n.title}” will also disappear from the Doctor Portal.`,
							onConfirm: () => {
								remove("notifications", n.id);
								toast("Notification deleted.");
							}
						})
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Notifications",
			subtitle: "Announcements and reminders shown inside the Doctor Portal. Sending is simulated — no emails or messages leave this demo.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "plus",
				onClick: () => setForm(EMPTY$1),
				children: "Create Notification"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			padded: false,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 border-b border-border p-4 sm:grid-cols-2 lg:max-w-2xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
					value: q,
					onChange: setQ,
					placeholder: "Search notifications"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
					label: "Filter by type",
					value: type,
					onChange: setType,
					options: [{
						value: "All",
						label: "All types"
					}, ...NOTIFICATION_TYPES]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				columns,
				rows,
				minWidth: "min-w-[940px]",
				empty: {
					icon: "bell",
					title: "No notifications found",
					text: "Create a notification to reach doctors."
				}
			}, `${q}${type}`)]
		}),
		form && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
			title: form.id ? "Edit Notification" : "Create Notification",
			fields,
			initial: form,
			submitLabel: form.id ? "Save changes" : "Save Notification",
			onClose: () => setForm(null),
			onSubmit: (v) => {
				save("notifications", v, "n");
				if (v.status === "Sent") log(`Sent the notification “${v.title}”`);
				toast(v.status === "Sent" ? "Notification sent to the Doctor Portal (simulated)." : "Notification saved as a draft.");
				setForm(null);
			}
		})
	] });
}
function Overview() {
	const { doctors, sessions, registrations, attendance, recordings, materials, activities, navigate, settings } = useApp();
	const look = useLookups();
	const upcoming = sessions.filter((s) => [
		"Upcoming",
		"Published",
		"Live"
	].includes(s.status) && s.date >= today()).sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));
	const completed = sessions.filter((s) => s.status === "Completed");
	const pending = registrations.filter((r) => r.status === "Pending");
	const present = attendance.filter((a) => a.status === "Present").length;
	const growth = lastMonths(6).map((m) => ({
		label: m.label,
		value: doctors.filter((d) => d.registrationDate.slice(0, 7) <= m.key).length
	}));
	const sessionMonths = lastMonths(4, 1).map((m) => ({
		label: m.label,
		value: sessions.filter((s) => s.date.slice(0, 7) === m.key).length
	}));
	const attendanceBySession = sessions.map((s) => {
		const rows = attendance.filter((a) => a.sessionId === s.id);
		const p = rows.filter((a) => a.status === "Present").length;
		return {
			label: s.title,
			value: pct(p, rows.length),
			display: `${pct(p, rows.length)}% (${p}/${rows.length})`,
			total: rows.length
		};
	}).filter((x) => x.total);
	const topics = Object.entries(registrations.reduce((acc, r) => {
		const sp = look.session[r.sessionId]?.specialty;
		if (sp) acc[sp] = (acc[sp] || 0) + 1;
		return acc;
	}, {})).map(([label, value]) => ({
		label,
		value,
		display: `${value} registrations`
	})).sort((a, b) => b.value - a.value).slice(0, 6);
	const recentDoctors = [...doctors].sort((a, b) => b.registrationDate.localeCompare(a.registrationDate)).slice(0, 5);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHeader, {
			title: "Dashboard",
			subtitle: `Academic Operations Console · Welcome back, ${settings.adminName.split(" ")[0]}.`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				icon: "chart",
				onClick: () => navigate("reports"),
				children: "View reports"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "plus",
				onClick: () => navigate("sessions", { create: true }),
				children: "New session"
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-2.5 text-xs font-bold tracking-wider text-muted-foreground uppercase",
			children: "Learners & Live Classes"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "users",
					label: "Total Registered Doctors",
					value: doctors.length,
					hint: `${doctors.filter((d) => d.status === "Active").length} active accounts`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "video",
					label: "Total Live Sessions",
					value: sessions.length,
					tone: "navy",
					hint: "All statuses"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "calendar",
					label: "Upcoming Sessions",
					value: upcoming.length,
					hint: "Open or scheduled"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "checkCircle",
					label: "Completed Sessions",
					value: completed.length,
					tone: "emerald"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-5 mb-2.5 text-xs font-bold tracking-wider text-muted-foreground uppercase",
			children: "Curriculum Library & Engagement"
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "playCircle",
					label: "Total Recorded Videos",
					value: recordings.length,
					tone: "navy",
					hint: `${recordings.filter((r) => r.status === "Published").length} published`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "book",
					label: "Total Learning Materials",
					value: materials.length,
					hint: `${materials.filter((m) => m.status === "Published").length} published`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "clock",
					label: "Pending Registrations",
					value: pending.length,
					tone: "warning",
					hint: "Awaiting your review"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "activity",
					label: "Average Attendance Rate",
					value: `${pct(present, attendance.length)}%`,
					tone: "emerald",
					hint: `${present} of ${attendance.length} marked present`
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "Doctor Registration Growth",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-sm text-muted-foreground",
						children: "Total registered doctors at the end of each month."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChart, { data: growth })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "Monthly Session Statistics",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-sm text-muted-foreground",
						children: "Sessions scheduled per month, including next month."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChart, {
						data: sessionMonths,
						tone: "bg-navy"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Attendance Overview",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => navigate("attendance"),
						children: "Manage"
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarList, {
						data: attendanceBySession,
						tone: "bg-emerald",
						max: 100,
						empty: "No attendance has been marked yet."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Most Popular Medical Topics",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarList, { data: topics })
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Recent Doctor Registrations",
					padded: false,
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => navigate("doctors"),
						children: "View all"
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: recentDoctors.map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => navigate("doctors", { doctorId: d.id }),
						className: "flex w-full items-center gap-3 border-b border-border px-5 py-3 text-left last:border-0 hover:bg-muted/50",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
								name: d.name,
								src: d.avatar,
								size: "sm"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-sm font-semibold text-foreground",
									children: d.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block truncate text-xs text-muted-foreground",
									children: [
										d.specialization,
										" · ",
										d.city
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "shrink-0 text-xs text-muted-foreground",
								children: fmtDate(d.registrationDate)
							})
						]
					}) }, d.id)) })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Upcoming Live Sessions",
					padded: false,
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => navigate("calendar"),
						children: "Calendar"
					}),
					children: upcoming.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", { children: upcoming.slice(0, 5).map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center gap-3 border-b border-border px-5 py-3 last:border-0",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
								src: s.thumbnail,
								alt: "",
								className: "h-11 w-14 shrink-0 rounded-lg"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block truncate text-sm font-semibold text-foreground",
									children: s.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "block truncate text-xs text-muted-foreground",
									children: [
										fmtDate(s.date),
										" · ",
										fmtTime(s.startTime),
										" · ",
										s.speaker
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status })
						]
					}, s.id)) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						icon: "calendar",
						title: "No upcoming sessions",
						text: "Create a session to see it here."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Recent Admin Activities",
					padded: false,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "max-h-80 overflow-y-auto",
						children: activities.slice(0, 8).map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3 border-b border-border px-5 py-3 last:border-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "activity",
								size: 16,
								className: "mt-0.5 text-primary"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-sm text-foreground",
									children: a.text
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "block text-xs text-muted-foreground",
									children: timeAgo(a.time)
								})]
							})]
						}, a.id))
					})
				})
			]
		})
	] });
}
var EMPTY = {
	title: "",
	description: "",
	specialty: "",
	speaker: "",
	sessionDate: today(),
	thumbnail: "",
	videoUrl: "",
	duration: 45,
	sessionId: "",
	access: "All Doctors",
	status: "Draft",
	featured: false,
	views: 0
};
function VideoModal({ recording, onClose, children }) {
	const [videoErr, setVideoErr] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Modal, {
		title: recording.title,
		size: "lg",
		onClose,
		children: [
			videoErr ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex aspect-video w-full flex-col items-center justify-center rounded-xl bg-navy px-6 text-center text-navy-foreground",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "playCircle",
						size: 40,
						className: "text-emerald"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-base font-bold",
						children: "Video preview unavailable"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-1 max-w-md text-sm text-navy-foreground/75",
						children: "The sample stream could not be reached from this browser. You can open the configured video URL in a new tab."
					}),
					recording.videoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						icon: "external",
						className: "mt-4",
						onClick: () => window.open(recording.videoUrl, "_blank", "noopener"),
						children: "Open video link"
					})
				]
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
				src: recording.videoUrl,
				poster: recording.thumbnail || void 0,
				controls: true,
				preload: "metadata",
				onError: () => setVideoErr(true),
				className: "aspect-video w-full rounded-xl bg-navy",
				children: "Your browser cannot play this video."
			}, recording.videoUrl),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-xs text-muted-foreground",
				children: "Sample video for demonstration. Medielixir does not host video files in this demo."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-3 text-sm font-semibold text-navy",
				children: [
					recording.speaker,
					" · ",
					recording.specialty,
					" · ",
					fmtDuration(recording.duration)
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-1 text-sm leading-relaxed text-muted-foreground",
				children: recording.description
			}),
			children
		]
	});
}
function Recordings() {
	const { recordings, sessions, watched, save, patch, remove, confirm, toast, log } = useApp();
	const [form, setForm] = (0, import_react.useState)(null);
	const [preview, setPreview] = (0, import_react.useState)(null);
	const [q, setQ] = (0, import_react.useState)("");
	const [specialty, setSpecialty] = (0, import_react.useState)("All");
	const [status, setStatus] = (0, import_react.useState)("All");
	const fields = [
		{
			name: "title",
			label: "Video Title",
			required: true,
			full: true
		},
		{
			name: "description",
			label: "Description",
			type: "textarea",
			required: true
		},
		{
			name: "specialty",
			label: "Medical Specialty",
			type: "select",
			options: SPECIALTIES,
			required: true
		},
		{
			name: "speaker",
			label: "Speaker Name",
			required: true
		},
		{
			name: "sessionDate",
			label: "Session Date",
			type: "date",
			required: true
		},
		{
			name: "duration",
			label: "Video Duration (minutes)",
			type: "number",
			min: 1,
			required: true
		},
		{
			name: "thumbnail",
			label: "Thumbnail URL",
			type: "url",
			full: true,
			placeholder: "https://…"
		},
		{
			name: "videoUrl",
			label: "Video URL",
			type: "url",
			required: true,
			full: true,
			placeholder: "https://…/lecture.mp4",
			hint: "Link to a video file your browser can play (for example an .mp4)."
		},
		{
			name: "sessionId",
			label: "Related Session",
			type: "select",
			options: sessions.map((s) => ({
				value: s.id,
				label: s.title
			})),
			placeholder: "None"
		},
		{
			name: "access",
			label: "Access Permission",
			type: "select",
			options: ACCESS_LEVELS,
			required: true,
			hint: "Restricted recordings need a related session."
		},
		{
			name: "status",
			label: "Access Status",
			type: "select",
			options: ["Published", "Draft"],
			required: true
		},
		{
			name: "featured",
			label: "Featured Recording",
			type: "toggle"
		}
	];
	const rows = recordings.filter((v) => matches(q, v.title, v.speaker) && (specialty === "All" || v.specialty === specialty) && (status === "All" || v.status === status));
	const columns = [
		{
			key: "title",
			label: "Recording",
			sort: (v) => v.title,
			render: (v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
					src: v.thumbnail,
					alt: "",
					icon: "play",
					className: "h-12 w-20 shrink-0 rounded-lg"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex max-w-64 items-center gap-1.5 font-semibold text-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "truncate",
							children: v.title
						}), v.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "star",
							size: 14,
							className: "text-warning"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: v.speaker
					})]
				})]
			})
		},
		{
			key: "specialty",
			label: "Specialty",
			sort: (v) => v.specialty,
			render: (v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: v.specialty
			})
		},
		{
			key: "sessionDate",
			label: "Session Date",
			sort: (v) => v.sessionDate,
			render: (v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: fmtDate(v.sessionDate)
			})
		},
		{
			key: "duration",
			label: "Duration",
			sort: (v) => v.duration,
			render: (v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: fmtDuration(v.duration)
			})
		},
		{
			key: "views",
			label: "Views",
			sort: (v) => v.views + watched.filter((w) => w.recordingId === v.id).length,
			render: (v) => v.views + watched.filter((w) => w.recordingId === v.id).length
		},
		{
			key: "access",
			label: "Access",
			render: (v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: v.access
			})
		},
		{
			key: "status",
			label: "Status",
			sort: (v) => v.status,
			render: (v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: v.status })
		},
		{
			key: "actions",
			label: "Actions",
			render: (v) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "playCircle",
						tone: "primary",
						label: `Preview ${v.title}`,
						onClick: () => setPreview(v)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "edit",
						label: `Edit ${v.title}`,
						onClick: () => setForm(v)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: v.status === "Published" ? "eyeOff" : "eye",
						label: v.status === "Published" ? `Unpublish ${v.title}` : `Publish ${v.title}`,
						onClick: () => {
							const next = v.status === "Published" ? "Draft" : "Published";
							patch("recordings", v.id, { status: next });
							log(`${next === "Published" ? "Published" : "Unpublished"} the recording “${v.title}”`);
							toast(next === "Published" ? "Recording published to the doctor library." : "Recording unpublished.");
						}
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "star",
						tone: v.featured ? "primary" : "default",
						label: v.featured ? `Remove ${v.title} from featured` : `Feature ${v.title}`,
						onClick: () => patch("recordings", v.id, { featured: !v.featured })
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "trash",
						tone: "danger",
						label: `Delete ${v.title}`,
						onClick: () => confirm({
							title: "Delete this recording?",
							danger: true,
							confirmLabel: "Delete recording",
							message: `“${v.title}” will be removed from the library.`,
							onConfirm: () => {
								remove("recordings", v.id);
								log(`Deleted the recording “${v.title}”`);
								toast("Recording deleted.");
							}
						})
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Recorded Sessions",
			subtitle: "Manage the recorded video library available to doctors.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "plus",
				onClick: () => setForm(EMPTY),
				children: "Add New Recording"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			padded: false,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 border-b border-border p-4 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
						value: q,
						onChange: setQ,
						placeholder: "Search recordings or speakers"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by specialty",
						value: specialty,
						onChange: setSpecialty,
						options: [{
							value: "All",
							label: "All specialties"
						}, ...SPECIALTIES]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by status",
						value: status,
						onChange: setStatus,
						options: [
							{
								value: "All",
								label: "All statuses"
							},
							"Published",
							"Draft"
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				columns,
				rows,
				pageSize: 6,
				minWidth: "min-w-[1080px]",
				empty: {
					icon: "playCircle",
					title: "No recordings found",
					text: "Add a recording or change the filters."
				}
			}, `${q}${specialty}${status}`)]
		}),
		form && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FormModal, {
			title: form.id ? "Edit Recording" : "Add New Recording",
			size: "lg",
			fields,
			initial: form,
			submitLabel: form.id ? "Save changes" : "Add Recording",
			onClose: () => setForm(null),
			onSubmit: (v) => {
				save("recordings", {
					...v,
					duration: Number(v.duration)
				}, "v");
				log(`${v.id ? "Updated" : "Added"} the recording “${v.title}”`);
				toast(v.id ? "Recording updated." : "Recording added.");
				setForm(null);
			}
		}),
		preview && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoModal, {
			recording: preview,
			onClose: () => setPreview(null)
		})
	] });
}
function Registrations() {
	const { registrations, sessions, params, setRegistrationStatus, navigate, toast, log, confirm } = useApp();
	const look = useLookups();
	const [q, setQ] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("All");
	const [sessionId, setSessionId] = (0, import_react.useState)(params.sessionId || "All");
	const [selected, setSelected] = (0, import_react.useState)([]);
	const rows = registrations.map((r) => ({
		...r,
		doctor: look.doctor[r.doctorId],
		session: look.session[r.sessionId]
	})).filter((r) => r.doctor && r.session).filter((r) => matches(q, r.doctor.name, r.doctor.email, r.session.title, r.doctor.specialization) && (status === "All" || r.status === status) && (sessionId === "All" || r.sessionId === sessionId)).sort((a, b) => b.date.localeCompare(a.date));
	const pendingIds = rows.filter((r) => r.status === "Pending").map((r) => r.id);
	const selectedPending = selected.filter((id) => pendingIds.includes(id));
	const update = (r, next) => {
		setRegistrationStatus(r.id, next);
		log(`${next} registration of ${r.doctor.name} for “${r.session.title}”`);
		toast(`Registration ${next.toLowerCase()}.`);
	};
	const bulkApprove = () => {
		const ids = selectedPending.length ? selectedPending : pendingIds;
		confirm({
			title: "Approve registrations?",
			confirmLabel: `Approve ${ids.length}`,
			message: `${ids.length} pending registration${ids.length === 1 ? "" : "s"} will be approved. The doctors will be able to join their sessions.`,
			onConfirm: () => {
				setRegistrationStatus(ids, "Approved");
				setSelected([]);
				log(`Bulk approved ${ids.length} registrations`);
				toast(`${ids.length} registration${ids.length === 1 ? "" : "s"} approved.`);
			}
		});
	};
	const columns = [
		{
			key: "select",
			label: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "checkbox",
				className: "size-4 accent-primary",
				"aria-label": "Select all pending registrations",
				checked: pendingIds.length > 0 && selectedPending.length === pendingIds.length,
				onChange: (e) => setSelected(e.target.checked ? pendingIds : [])
			}),
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
				type: "checkbox",
				className: "size-4 accent-primary",
				"aria-label": `Select registration of ${r.doctor.name}`,
				disabled: r.status !== "Pending",
				checked: selected.includes(r.id),
				onChange: (e) => setSelected((s) => e.target.checked ? [...s, r.id] : s.filter((x) => x !== r.id))
			})
		},
		{
			key: "doctor",
			label: "Doctor Name",
			sort: (r) => r.doctor.name,
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold whitespace-nowrap text-foreground",
				children: r.doctor.name
			})
		},
		{
			key: "session",
			label: "Session Name",
			sort: (r) => r.session.title,
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block max-w-64 truncate",
				title: r.session.title,
				children: r.session.title
			})
		},
		{
			key: "date",
			label: "Registration Date",
			sort: (r) => r.date,
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: fmtDate(r.date)
			})
		},
		{
			key: "email",
			label: "Email",
			render: (r) => r.doctor.email
		},
		{
			key: "specialization",
			label: "Specialization",
			sort: (r) => r.doctor.specialization,
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: r.doctor.specialization
			})
		},
		{
			key: "status",
			label: "Status",
			sort: (r) => r.status,
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status })
		},
		{
			key: "actions",
			label: "Actions",
			render: (r) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "check",
						tone: "success",
						label: `Approve registration of ${r.doctor.name}`,
						disabled: r.status === "Approved",
						onClick: () => update(r, "Approved")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "x",
						tone: "danger",
						label: `Reject registration of ${r.doctor.name}`,
						disabled: r.status === "Rejected",
						onClick: () => update(r, "Rejected")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "slash",
						label: `Cancel registration of ${r.doctor.name}`,
						disabled: r.status === "Cancelled",
						onClick: () => update(r, "Cancelled")
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(IconButton, {
						icon: "user",
						tone: "primary",
						label: `View profile of ${r.doctor.name}`,
						onClick: () => navigate("doctors", { doctorId: r.doctorId })
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Registrations",
		subtitle: "Review and manage doctor registrations for every session.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			icon: "checkCircle",
			variant: "success",
			disabled: !pendingIds.length,
			onClick: bulkApprove,
			children: selectedPending.length ? `Bulk Approve (${selectedPending.length})` : `Bulk Approve All Pending (${pendingIds.length})`
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		padded: false,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-3 border-b border-border p-4 sm:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
					value: q,
					onChange: setQ,
					placeholder: "Search doctor, email or session"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
					label: "Filter by registration status",
					value: status,
					onChange: setStatus,
					options: [{
						value: "All",
						label: "All statuses"
					}, ...REGISTRATION_STATUSES]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
					label: "Filter by session",
					value: sessionId,
					onChange: setSessionId,
					options: [{
						value: "All",
						label: "All sessions"
					}, ...sessions.map((s) => ({
						value: s.id,
						label: s.title
					}))]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
			columns,
			rows,
			minWidth: "min-w-[1100px]",
			empty: {
				icon: "clipboard",
				title: "No registrations found",
				text: "Registrations appear here when doctors sign up for sessions."
			}
		}, `${q}${status}${sessionId}`)]
	})] });
}
function Reports() {
	const { doctors, sessions, registrations, attendance, recordings, watched, materials, downloads, toast } = useApp();
	const look = useLookups();
	const [fromDate, setFromDate] = (0, import_react.useState)("");
	const [toDate, setToDate] = (0, import_react.useState)("");
	const [specialty, setSpecialty] = (0, import_react.useState)("All");
	const [sessionId, setSessionId] = (0, import_react.useState)("All");
	const [doctorId, setDoctorId] = (0, import_react.useState)("All");
	const inRange = (iso) => (!fromDate || iso && iso >= fromDate) && (!toDate || iso && iso <= toDate);
	const filteredSessions = (0, import_react.useMemo)(() => sessions.filter((s) => inRange(s.date) && (specialty === "All" || s.specialty === specialty) && (sessionId === "All" || s.id === sessionId)), [
		sessions,
		fromDate,
		toDate,
		specialty,
		sessionId
	]);
	(0, import_react.useMemo)(() => new Set(filteredSessions.map((s) => s.id)), [filteredSessions]);
	const filteredDoctors = (0, import_react.useMemo)(() => doctors.filter((d) => (specialty === "All" || d.specialization === specialty) && (doctorId === "All" || d.id === doctorId)), [
		doctors,
		specialty,
		doctorId
	]);
	const filteredDoctorIds = (0, import_react.useMemo)(() => new Set(filteredDoctors.map((d) => d.id)), [filteredDoctors]);
	const filteredRegs = (0, import_react.useMemo)(() => registrations.filter((r) => {
		const doc = look.doctor[r.doctorId];
		const ses = look.session[r.sessionId];
		if (!doc || !ses) return false;
		if (!inRange(r.date)) return false;
		if (specialty !== "All" && ses.specialty !== specialty && doc.specialization !== specialty) return false;
		if (sessionId !== "All" && r.sessionId !== sessionId) return false;
		if (doctorId !== "All" && r.doctorId !== doctorId) return false;
		return true;
	}), [
		registrations,
		look,
		fromDate,
		toDate,
		specialty,
		sessionId,
		doctorId
	]);
	const filteredAttendance = (0, import_react.useMemo)(() => attendance.filter((a) => {
		const ses = look.session[a.sessionId];
		const doc = look.doctor[a.doctorId];
		if (!ses || !doc) return false;
		if (!inRange(ses.date)) return false;
		if (specialty !== "All" && ses.specialty !== specialty && doc.specialization !== specialty) return false;
		if (sessionId !== "All" && a.sessionId !== sessionId) return false;
		if (doctorId !== "All" && a.doctorId !== doctorId) return false;
		return true;
	}), [
		attendance,
		look,
		fromDate,
		toDate,
		specialty,
		sessionId,
		doctorId
	]);
	const presentCount = filteredAttendance.filter((a) => a.status === "Present").length;
	const attendancePct = pct(presentCount, filteredAttendance.length);
	const monthlyEnrollment = lastMonths(6).map((m) => ({
		label: m.label,
		value: filteredRegs.filter((r) => r.date.slice(0, 7) === m.key).length
	}));
	const sessionParticipation = (0, import_react.useMemo)(() => filteredSessions.map((s) => {
		const regs = filteredRegs.filter((r) => r.sessionId === s.id && holdsSeat(r)).length;
		const approved = filteredRegs.filter((r) => r.sessionId === s.id && r.status === "Approved").length;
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
			rate: pct(present, attRows.length || approved)
		};
	}).sort((a, b) => b.date.localeCompare(a.date)), [
		filteredSessions,
		filteredRegs,
		filteredAttendance
	]);
	const topRecordings = (0, import_react.useMemo)(() => recordings.filter((v) => (specialty === "All" || v.specialty === specialty) && (sessionId === "All" || v.sessionId === sessionId)).map((v) => {
		const extraViews = watched.filter((w) => w.recordingId === v.id && inRange(w.date) && (doctorId === "All" || w.doctorId === doctorId)).length;
		const total = doctorId === "All" && !fromDate && !toDate ? v.views + extraViews : extraViews;
		return {
			label: v.title,
			value: total,
			display: `${total} views`,
			specialty: v.specialty
		};
	}).sort((a, b) => b.value - a.value).slice(0, 6), [
		recordings,
		watched,
		specialty,
		sessionId,
		doctorId,
		fromDate,
		toDate
	]);
	const topSpecialties = (0, import_react.useMemo)(() => {
		const counts = {};
		filteredRegs.forEach((r) => {
			const sp = look.session[r.sessionId]?.specialty;
			if (sp) counts[sp] = (counts[sp] || 0) + 1;
		});
		return Object.entries(counts).map(([label, value]) => ({
			label,
			value,
			display: `${value} enrollments`
		})).sort((a, b) => b.value - a.value).slice(0, 6);
	}, [filteredRegs, look]);
	const topResources = (0, import_react.useMemo)(() => materials.filter((m) => {
		const ses = look.session[m.sessionId];
		if (sessionId !== "All" && m.sessionId !== sessionId) return false;
		if (specialty !== "All" && ses && ses.specialty !== specialty) return false;
		return true;
	}).map((m) => {
		const extra = downloads.filter((d) => d.materialId === m.id && inRange(d.date) && (doctorId === "All" || d.doctorId === doctorId)).length;
		const total = doctorId === "All" && !fromDate && !toDate ? m.downloads + extra : extra;
		return {
			label: m.title,
			value: total,
			display: `${total} opens`,
			category: m.category
		};
	}).sort((a, b) => b.value - a.value).slice(0, 6), [
		materials,
		downloads,
		look,
		sessionId,
		specialty,
		doctorId,
		fromDate,
		toDate
	]);
	const doctorEngagement = (0, import_react.useMemo)(() => doctors.filter((d) => filteredDoctorIds.has(d.id)).map((d) => {
		const regs = filteredRegs.filter((r) => r.doctorId === d.id).length;
		const attended = filteredAttendance.filter((a) => a.doctorId === d.id && a.status === "Present");
		const watchedList = watched.filter((w) => w.doctorId === d.id && inRange(w.date));
		const dlCount = downloads.filter((dl) => dl.doctorId === d.id && inRange(dl.date)).length;
		const minutes = attended.reduce((sum, a) => sum + (look.session[a.sessionId]?.duration || 0), 0) + watchedList.reduce((sum, w) => sum + (recordings.find((r) => r.id === w.recordingId)?.duration || 0), 0);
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
			score: regs * 2 + attended.length * 4 + watchedList.length * 2 + dlCount
		};
	}).sort((a, b) => b.score - a.score), [
		doctors,
		filteredDoctorIds,
		filteredRegs,
		filteredAttendance,
		watched,
		downloads,
		look,
		recordings,
		fromDate,
		toDate
	]);
	const resetFilters = () => {
		setFromDate("");
		setToDate("");
		setSpecialty("All");
		setSessionId("All");
		setDoctorId("All");
	};
	const exportSessionReport = () => {
		downloadCSV(`medielixir-session-report-${today()}.csv`, [
			{
				label: "Session Title",
				value: (s) => s.title
			},
			{
				label: "Specialty",
				value: (s) => s.specialty
			},
			{
				label: "Date",
				value: (s) => s.date
			},
			{
				label: "Status",
				value: (s) => s.status
			},
			{
				label: "Enrolled",
				value: (s) => s.regs
			},
			{
				label: "Approved",
				value: (s) => s.approved
			},
			{
				label: "Present",
				value: (s) => s.present
			},
			{
				label: "Capacity",
				value: (s) => s.capacity
			},
			{
				label: "Attendance %",
				value: (s) => `${s.rate}%`
			}
		], sessionParticipation);
		toast("Session participation report exported.", "info");
	};
	const exportEngagementReport = () => {
		downloadCSV(`medielixir-doctor-engagement-${today()}.csv`, [
			{
				label: "Doctor Name",
				value: (d) => d.name
			},
			{
				label: "Specialization",
				value: (d) => d.specialization
			},
			{
				label: "City",
				value: (d) => d.city
			},
			{
				label: "Registrations",
				value: (d) => d.regs
			},
			{
				label: "Sessions Attended",
				value: (d) => d.attended
			},
			{
				label: "Recordings Watched",
				value: (d) => d.watched
			},
			{
				label: "Resources Opened",
				value: (d) => d.resources
			},
			{
				label: "Learning Time",
				value: (d) => fmtDuration(d.minutes)
			},
			{
				label: "Engagement Score",
				value: (d) => d.score
			}
		], doctorEngagement);
		toast("Doctor engagement report exported.", "info");
	};
	const exportContentReport = () => {
		const rows = [...topRecordings.map((r) => ({
			type: "Recording",
			title: r.label,
			group: r.specialty,
			count: r.value
		})), ...topResources.map((m) => ({
			type: "Material",
			title: m.label,
			group: m.category,
			count: m.value
		}))];
		downloadCSV(`medielixir-content-usage-${today()}.csv`, [
			{
				label: "Content Type",
				value: (r) => r.type
			},
			{
				label: "Title",
				value: (r) => r.title
			},
			{
				label: "Category / Specialty",
				value: (r) => r.group
			},
			{
				label: "Views / Opens",
				value: (r) => r.count
			}
		], rows);
		toast("Content usage report exported.", "info");
	};
	const sessionCols = [
		{
			key: "title",
			label: "Session",
			sort: (s) => s.title,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "block max-w-64 truncate font-semibold text-foreground",
				children: s.title
			})
		},
		{
			key: "specialty",
			label: "Specialty",
			sort: (s) => s.specialty
		},
		{
			key: "date",
			label: "Date",
			sort: (s) => s.date,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: fmtDate(s.date)
			})
		},
		{
			key: "regs",
			label: "Enrolled",
			sort: (s) => s.regs,
			render: (s) => `${s.regs} / ${s.capacity}`
		},
		{
			key: "present",
			label: "Attended",
			sort: (s) => s.present
		},
		{
			key: "rate",
			label: "Attendance %",
			sort: (s) => s.rate,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-bold text-navy",
				children: [s.rate, "%"]
			})
		},
		{
			key: "status",
			label: "Status",
			sort: (s) => s.status,
			render: (s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status })
		}
	];
	const doctorCols = [
		{
			key: "name",
			label: "Doctor",
			sort: (d) => d.name,
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-semibold text-foreground",
				children: d.name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-xs text-muted-foreground",
				children: [
					d.specialization,
					" · ",
					d.city
				]
			})] })
		},
		{
			key: "regs",
			label: "Registrations",
			sort: (d) => d.regs
		},
		{
			key: "attended",
			label: "Attended",
			sort: (d) => d.attended
		},
		{
			key: "watched",
			label: "Recordings",
			sort: (d) => d.watched
		},
		{
			key: "resources",
			label: "Resources",
			sort: (d) => d.resources
		},
		{
			key: "minutes",
			label: "Learning Time",
			sort: (d) => d.minutes,
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "whitespace-nowrap",
				children: fmtDuration(d.minutes)
			})
		},
		{
			key: "score",
			label: "Engagement",
			sort: (d) => d.score,
			render: (d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "font-bold text-primary",
				children: [d.score, " pts"]
			})
		}
	];
	const hasFilters = Boolean(fromDate || toDate || specialty !== "All" || sessionId !== "All" || doctorId !== "All");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHeader, {
			title: "Reports & Analytics",
			subtitle: "Analyze enrollments, session participation, attendance rates and content engagement.",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					icon: "download",
					onClick: exportSessionReport,
					children: "Session CSV"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					icon: "download",
					onClick: exportEngagementReport,
					children: "Engagement CSV"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					icon: "download",
					onClick: exportContentReport,
					children: "Content CSV"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "mb-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "rep-from",
						className: "mb-1 block text-xs font-semibold text-muted-foreground uppercase",
						children: "From Date"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "rep-from",
						type: "date",
						value: fromDate,
						onChange: (e) => setFromDate(e.target.value),
						className: inputClass
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "rep-to",
						className: "mb-1 block text-xs font-semibold text-muted-foreground uppercase",
						children: "To Date"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						id: "rep-to",
						type: "date",
						value: toDate,
						onChange: (e) => setToDate(e.target.value),
						className: inputClass
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "rep-spec",
						className: "mb-1 block text-xs font-semibold text-muted-foreground uppercase",
						children: "Specialty"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by specialty",
						value: specialty,
						onChange: setSpecialty,
						options: [{
							value: "All",
							label: "All specialties"
						}, ...SPECIALTIES]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "rep-ses",
						className: "mb-1 block text-xs font-semibold text-muted-foreground uppercase",
						children: "Session"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by session",
						value: sessionId,
						onChange: setSessionId,
						options: [{
							value: "All",
							label: "All sessions"
						}, ...sessions.map((s) => ({
							value: s.id,
							label: s.title
						}))]
					})] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
						htmlFor: "rep-doc",
						className: "mb-1 block text-xs font-semibold text-muted-foreground uppercase",
						children: "Doctor"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by doctor",
						value: doctorId,
						onChange: setDoctorId,
						options: [{
							value: "All",
							label: "All doctors"
						}, ...doctors.map((d) => ({
							value: d.id,
							label: d.name
						}))]
					})] })
				]
			}), hasFilters && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "sm",
					icon: "refresh",
					onClick: resetFilters,
					children: "Reset filters"
				})
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "clipboard",
					label: "Total Registrations",
					value: filteredRegs.length,
					hint: `${filteredRegs.filter((r) => r.status === "Approved").length} approved`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "users",
					label: "Active Doctors",
					value: filteredDoctors.filter((d) => d.status === "Active").length,
					tone: "navy",
					hint: `of ${filteredDoctors.length} matching`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "activity",
					label: "Attendance Rate",
					value: `${attendancePct}%`,
					tone: "emerald",
					hint: `${presentCount} present of ${filteredAttendance.length}`
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
					icon: "book",
					label: "Resource & Video Opens",
					value: topRecordings.reduce((a, b) => a + b.value, 0) + topResources.reduce((a, b) => a + b.value, 0),
					tone: "warning",
					hint: "Combined views & downloads"
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-6 grid gap-6 lg:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					title: "Monthly Enrollment",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mb-4 text-sm text-muted-foreground",
						children: "Session registrations recorded per month over the last 6 months."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarChart, { data: monthlyEnrollment })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Most Popular Specialties",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarList, {
						data: topSpecialties,
						empty: "No registrations match the selected filters."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Most Viewed Recordings",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarList, {
						data: topRecordings,
						tone: "bg-navy",
						empty: "No recordings match the selected filters."
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Learning Resource Usage",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarList, {
						data: topResources,
						tone: "bg-emerald",
						empty: "No materials match the selected filters."
					})
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Session Participation & Attendance",
			className: "mt-6",
			padded: false,
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "sm",
				icon: "download",
				onClick: exportSessionReport,
				children: "Export"
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				columns: sessionCols,
				rows: sessionParticipation,
				pageSize: 6,
				minWidth: "min-w-[820px]",
				empty: {
					icon: "video",
					title: "No sessions match",
					text: "Adjust the date range or filters above."
				}
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			title: "Doctor Engagement Breakdown",
			className: "mt-6",
			padded: false,
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				size: "sm",
				icon: "download",
				onClick: exportEngagementReport,
				children: "Export"
			}),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DataTable, {
				columns: doctorCols,
				rows: doctorEngagement,
				pageSize: 6,
				minWidth: "min-w-[820px]",
				empty: {
					icon: "users",
					title: "No doctors match",
					text: "Adjust the specialty or doctor filter above."
				}
			})
		})
	] });
}
function Settings() {
	const { settings, setSettings, meet, navigate, log, toast } = useApp();
	const [form, setForm] = (0, import_react.useState)(settings);
	const [errors, setErrors] = (0, import_react.useState)({});
	const update = (key, value) => {
		setForm((f) => ({
			...f,
			[key]: value
		}));
		setErrors((e) => ({
			...e,
			[key]: void 0
		}));
	};
	const saveAll = (e) => {
		e.preventDefault();
		const errs = {};
		if (!form.businessName.trim()) errs.businessName = "Business name is required.";
		if (!form.adminName.trim()) errs.adminName = "Admin name is required.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) errs.businessEmail = "Enter a valid business email.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.adminEmail.trim())) errs.adminEmail = "Enter a valid admin email.";
		if (Number(form.defaultDuration) < 5) errs.defaultDuration = "Duration must be at least 5 minutes.";
		if (Number(form.defaultMaxParticipants) < 1) errs.defaultMaxParticipants = "Must allow at least 1 participant.";
		setErrors(errs);
		if (Object.keys(errs).length) return;
		setSettings({
			...form,
			defaultDuration: Number(form.defaultDuration),
			defaultMaxParticipants: Number(form.defaultMaxParticipants),
			deadlineDays: Number(form.deadlineDays)
		});
		log("Updated Medielixir platform settings");
		toast("Settings saved.");
	};
	const resetDefaults = () => {
		const defaults = buildSettings();
		setForm(defaults);
		setSettings(defaults);
		log("Restored default platform settings");
		toast("Settings restored to defaults.", "info");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PageHeader, {
		title: "Settings",
		subtitle: "Configure Medielixir business, branding, session, registration and integration defaults.",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			variant: "outline",
			icon: "refresh",
			onClick: resetDefaults,
			children: "Reset Defaults"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
			type: "submit",
			form: "settings-form",
			icon: "check",
			children: "Save Settings"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		id: "settings-form",
		onSubmit: saveAll,
		className: "space-y-6",
		noValidate: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid gap-6 lg:grid-cols-2",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Business Information",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "s-bname",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Business Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "s-bname",
									className: inputClass,
									value: form.businessName,
									onChange: (e) => update("businessName", e.target.value)
								}),
								errors.businessName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.businessName
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "s-oname",
								className: "mb-1.5 block text-sm font-semibold",
								children: "Client / Owner Name"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "s-oname",
								className: inputClass,
								value: form.ownerName,
								onChange: (e) => update("ownerName", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "s-bemail",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Business Email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "s-bemail",
									type: "email",
									className: inputClass,
									value: form.businessEmail,
									onChange: (e) => update("businessEmail", e.target.value)
								}),
								errors.businessEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.businessEmail
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "s-bphone",
								className: "mb-1.5 block text-sm font-semibold",
								children: "Contact Number"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "s-bphone",
								className: inputClass,
								value: form.businessPhone,
								onChange: (e) => update("businessPhone", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "s-bloc",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Location"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "s-bloc",
									className: inputClass,
									value: form.businessLocation,
									onChange: (e) => update("businessLocation", e.target.value)
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Brand Information",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
							htmlFor: "s-tagline",
							className: "mb-1.5 block text-sm font-semibold",
							children: "Brand Tagline"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							id: "s-tagline",
							className: inputClass,
							value: form.brandTagline,
							onChange: (e) => update("brandTagline", e.target.value)
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid gap-3 sm:grid-cols-3",
							children: [
								{
									key: "brandPrimary",
									label: "Primary Teal"
								},
								{
									key: "brandSecondary",
									label: "Secondary Navy"
								},
								{
									key: "brandAccent",
									label: "Accent Emerald"
								}
							].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl border border-border p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "size-6 shrink-0 rounded-md border border-border",
										style: { backgroundColor: form[c.key] }
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs font-semibold text-foreground",
										children: c.label
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									"aria-label": c.label,
									className: "mt-2 w-full rounded-md border border-border px-2 py-1 text-xs font-mono text-foreground",
									value: form[c.key],
									onChange: (e) => update(c.key, e.target.value)
								})]
							}, c.key))
						})]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Admin Profile",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "s-aname",
										className: "mb-1.5 block text-sm font-semibold",
										children: "Administrator Name"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "s-aname",
										className: inputClass,
										value: form.adminName,
										onChange: (e) => update("adminName", e.target.value)
									}),
									errors.adminName && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs font-medium text-destructive",
										children: errors.adminName
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "s-aemail",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Admin Email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "s-aemail",
									type: "email",
									className: inputClass,
									value: form.adminEmail,
									onChange: (e) => update("adminEmail", e.target.value)
								}),
								errors.adminEmail && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.adminEmail
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "s-arole",
								className: "mb-1.5 block text-sm font-semibold",
								children: "Role Title"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "s-arole",
								className: inputClass,
								value: form.adminRole,
								onChange: (e) => update("adminRole", e.target.value)
							})] })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Session Settings",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid gap-4 sm:grid-cols-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "s-dur",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Default Duration (minutes)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "s-dur",
									type: "number",
									min: 5,
									className: inputClass,
									value: form.defaultDuration,
									onChange: (e) => update("defaultDuration", e.target.value)
								}),
								errors.defaultDuration && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.defaultDuration
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "s-max",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Default Max Participants"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "s-max",
									type: "number",
									min: 1,
									className: inputClass,
									value: form.defaultMaxParticipants,
									onChange: (e) => update("defaultMaxParticipants", e.target.value)
								}),
								errors.defaultMaxParticipants && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.defaultMaxParticipants
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "s-tz",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Default Timezone"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
									label: "Timezone",
									value: form.timezone,
									onChange: (val) => update("timezone", val),
									options: [
										"Asia/Kolkata (IST)",
										"UTC",
										"Asia/Dubai (GST)",
										"Asia/Singapore (SGT)"
									]
								})]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Registration Settings",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-4 border-b border-border pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-foreground",
									children: "Auto-Approve Registrations"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "When on, doctors registering from the Doctor Portal are approved immediately."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									checked: form.autoApprove,
									onChange: (val) => update("autoApprove", val),
									label: "Auto-approve registrations"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-between gap-4 border-b border-border pb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm font-semibold text-foreground",
									children: "Allow Self-Cancellation"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Allows doctors to cancel upcoming session registrations from My Registrations."
								})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
									checked: form.allowCancellation,
									onChange: (val) => update("allowCancellation", val),
									label: "Allow registration cancellation"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "s-dld",
								className: "mb-1.5 block text-sm font-semibold",
								children: "Default Registration Cutoff (days before session)"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "s-dld",
								type: "number",
								min: 0,
								className: inputClass,
								value: form.deadlineDays,
								onChange: (e) => update("deadlineDays", e.target.value)
							})] })
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Notification Preferences",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-4",
						children: [
							{
								key: "notifyNewRegistration",
								title: "New Doctor Registration Alerts",
								desc: "Highlight pending session approvals in the top notification bell."
							},
							{
								key: "notifySessionReminder",
								title: "Upcoming Session Reminders",
								desc: "Display pre-session reminders for registered doctors."
							},
							{
								key: "notifyNewRecording",
								title: "New Recording Announcements",
								desc: "Notify doctors when new video lectures are published."
							},
							{
								key: "notifyWeeklyDigest",
								title: "Weekly Summary Digest (Demo)",
								desc: "Include weekly LMS activity digest in admin preferences."
							}
						].map((pref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between gap-4 border-b border-border pb-3 last:border-0 last:pb-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm font-semibold text-foreground",
								children: pref.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: pref.desc
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toggle, {
								checked: Boolean(form[pref.key]),
								onChange: (val) => update(pref.key, val),
								label: pref.title
							})]
						}, pref.key))
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			title: "Integration Settings",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "Integrations run in Demo Mode. Google Workspace OAuth and Calendar/Meet provisioning are simulated locally." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-col gap-4 rounded-xl border border-border p-4 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "video",
							size: 20
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-bold text-navy",
						children: "Google Meet & Workspace"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: meet.connected ? `Connected as ${meet.account}` : "Not connected — connect in Demo Mode to generate sample links."
					})] })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: meet.connected ? "Connected" : "Not connected" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "outline",
						size: "sm",
						icon: "link",
						onClick: () => navigate("meet"),
						children: "Manage Google Meet"
					})]
				})]
			})]
		})]
	})] });
}
function Login() {
	const { login, doctors, sessions, recordings, materials, educators, settings, content, toast } = useApp();
	const [role, setRole] = (0, import_react.useState)("doctor");
	const [email, setEmail] = (0, import_react.useState)(DEMO_CREDENTIALS.doctor.email);
	const [password, setPassword] = (0, import_react.useState)("");
	const [showPassword, setShowPassword] = (0, import_react.useState)(false);
	const [error, setError] = (0, import_react.useState)("");
	const [forgotMode, setForgotMode] = (0, import_react.useState)(false);
	const [resetEmail, setResetEmail] = (0, import_react.useState)(DEMO_CREDENTIALS.doctor.email);
	const [resetSent, setResetSent] = (0, import_react.useState)(false);
	const [resetError, setResetError] = (0, import_react.useState)("");
	const pickRole = (nextRole) => {
		setRole(nextRole);
		setEmail(DEMO_CREDENTIALS[nextRole].email);
		setResetEmail(DEMO_CREDENTIALS[nextRole].email);
		setPassword("");
		setError("");
	};
	const fillDemo = () => {
		setEmail(DEMO_CREDENTIALS[role].email);
		setPassword(DEMO_CREDENTIALS[role].password);
		setError("");
	};
	const handleSubmit = (e) => {
		e.preventDefault();
		if (!email.trim()) {
			setError("Please enter your email address.");
			return;
		}
		if (!password) {
			setError("Please enter your password.");
			return;
		}
		const res = login(email, password, role);
		if (!res.ok) setError(res.error);
	};
	const handleReset = (e) => {
		e.preventDefault();
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail.trim())) {
			setResetError("Enter a valid email address.");
			return;
		}
		setResetError("");
		setResetSent(true);
		toast("Password reset simulation completed.", "info");
	};
	const featuredCourses = sessions.filter((s) => [
		"Live",
		"Upcoming",
		"Published"
	].includes(s.status)).sort((a, b) => a.status === "Live" ? -1 : b.status === "Live" ? 1 : a.date.localeCompare(b.date)).slice(0, 2);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative min-h-screen overflow-hidden bg-background",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			"aria-hidden": "true",
			className: "pointer-events-none absolute inset-0 opacity-35",
			style: {
				backgroundImage: "radial-gradient(circle at 1px 1px, color-mix(in oklab, var(--color-primary) 16%, transparent) 1px, transparent 0)",
				backgroundSize: "24px 24px"
			}
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "relative mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 py-8 sm:px-6 lg:py-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid items-center gap-8 lg:grid-cols-12 lg:gap-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "order-2 space-y-6 lg:order-1 lg:col-span-7",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "overflow-hidden rounded-3xl bg-navy p-6 text-navy-foreground shadow-card sm:p-8",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, { light: true }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-emerald",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										name: "graduationCap",
										size: 14
									}), "Continuing Medical Education"]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 text-xs font-bold tracking-widest text-emerald uppercase",
								children: content.welcomeBanner
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl",
								children: content.heading
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-2.5 max-w-2xl text-sm leading-relaxed text-navy-foreground/80 sm:text-base",
								children: content.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-5 flex flex-wrap gap-1.5",
								children: [SPECIALTIES.slice(0, 6).map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-navy-foreground/90",
									children: sp
								}, sp)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-emerald",
									children: [
										"+",
										SPECIALTIES.length - 6,
										" specialties"
									]
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mb-3 text-xs font-bold tracking-wider text-navy-foreground/70 uppercase",
									children: "Featured Clinical Sessions"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid gap-3 sm:grid-cols-2",
									children: featuredCourses.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex gap-3 rounded-2xl border border-white/10 bg-white/5 p-3",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
											src: s.thumbnail,
											alt: s.title,
											className: "h-20 w-20 shrink-0 rounded-xl"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "min-w-0 flex-1",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
													className: "flex flex-wrap items-center gap-1.5",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
														className: `inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold ${s.status === "Live" ? "bg-destructive/20 text-white" : "bg-primary/30 text-white"}`,
														children: [s.status === "Live" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 animate-pulse rounded-full bg-destructive" }), s.status]
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "text-[11px] font-semibold text-emerald",
														children: s.specialty
													})]
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "mt-1 line-clamp-2 text-xs font-bold leading-snug text-white",
													children: s.title
												}),
												/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
													className: "mt-1 truncate text-[11px] text-navy-foreground/70",
													children: [
														fmtDate(s.date),
														" · ",
														fmtTime(s.startTime),
														" · ",
														fmtDuration(s.duration)
													]
												})
											]
										})]
									}, s.id))
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-6 flex flex-col gap-4 border-t border-white/15 pt-5 sm:flex-row sm:items-center sm:justify-between",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex -space-x-2",
										children: educators.slice(0, 4).map((e) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "rounded-full ring-2 ring-navy",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
												name: e.name,
												src: e.image,
												size: "sm"
											})
										}, e.id))
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-bold text-white",
											children: [
												educators.length,
												" Specialist Faculty · ",
												doctors.length,
												"+ Doctors"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "text-navy-foreground/70",
											children: [
												recordings.length,
												" recorded lectures · ",
												materials.length,
												" clinical guides"
											]
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-navy-foreground/75",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: "mapPin",
											size: 13,
											className: "text-emerald"
										}), settings.businessLocation]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: "mail",
											size: 13,
											className: "text-emerald"
										}), settings.businessEmail]
									})]
								})]
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "order-1 mx-auto w-full max-w-md rounded-3xl border border-border bg-card p-6 shadow-card sm:p-8 lg:order-2 lg:col-span-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: "primary",
							dot: false,
							children: "Academy Portal"
						})]
					}), !forgotMode ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-6 text-2xl font-extrabold tracking-tight text-navy",
							children: "Welcome to Medielixir"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Sign in as a doctor to start learning or as an administrator to manage courses."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-6 grid grid-cols-2 gap-2",
							role: "group",
							"aria-label": "Select portal role",
							children: [{
								id: "doctor",
								label: "Doctor Login",
								icon: "graduationCap"
							}, {
								id: "admin",
								label: "Admin Login",
								icon: "shield"
							}].map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: role === r.id ? "primary" : "outline",
								icon: r.icon,
								"aria-pressed": role === r.id,
								onClick: () => pickRole(r.id),
								children: r.label
							}, r.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "mt-5 space-y-4",
							onSubmit: handleSubmit,
							noValidate: true,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "login-email",
									className: "mb-1.5 block text-sm font-semibold text-foreground",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "login-email",
									type: "email",
									autoComplete: "username",
									className: inputClass,
									value: email,
									onChange: (e) => {
										setEmail(e.target.value);
										setError("");
									},
									placeholder: "doctor@medielixir.com"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mb-1.5 flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "login-password",
										className: "text-sm font-semibold text-foreground",
										children: "Password"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => {
											setForgotMode(true);
											setResetEmail(email || DEMO_CREDENTIALS[role].email);
											setResetSent(false);
											setResetError("");
										},
										className: "text-xs font-semibold text-primary hover:underline",
										children: "Forgot password?"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "login-password",
										type: showPassword ? "text" : "password",
										autoComplete: "current-password",
										className: `${inputClass} pr-10`,
										value: password,
										onChange: (e) => {
											setPassword(e.target.value);
											setError("");
										},
										placeholder: "Enter your password"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-label": showPassword ? "Hide password" : "Show password",
										onClick: () => setShowPassword((s) => !s),
										className: "absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground hover:text-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: showPassword ? "eyeOff" : "eye",
											size: 16
										})
									})]
								})] }),
								error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "rounded-lg border border-destructive/25 bg-destructive/5 px-3 py-2 text-sm font-medium text-destructive",
									role: "alert",
									children: error
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									type: "submit",
									size: "lg",
									className: "w-full",
									icon: "arrowRight",
									children: ["Sign In as ", role === "admin" ? "Administrator" : "Doctor"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 rounded-xl border border-border bg-muted/60 p-3.5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs font-bold tracking-wide text-navy uppercase",
										children: [
											"Demo ",
											role === "admin" ? "Admin" : "Doctor",
											" Access"
										]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: fillDemo,
										className: "text-xs font-semibold text-primary hover:underline",
										children: "Fill demo credentials"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-1.5 text-xs text-muted-foreground",
									children: [
										"Email:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: DEMO_CREDENTIALS[role].email
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [
										"Password:",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-foreground",
											children: DEMO_CREDENTIALS[role].password
										})
									]
								})
							]
						})
					] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setForgotMode(false),
							className: "mt-6 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "chevronLeft",
								size: 16
							}), " Back to login"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "mt-3 text-2xl font-extrabold tracking-tight text-navy",
							children: "Reset Password"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: "Enter your registered Medielixir email address to simulate a password reset request."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "Authentication is simulated locally. No real reset email is sent — use the demo password shown after submitting." })
						}),
						resetSent ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-5 rounded-xl border border-success/30 bg-success/10 p-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start gap-2.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: "checkCircle",
									size: 18,
									className: "mt-0.5 text-success"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-sm",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-bold text-navy",
											children: "Simulated reset instructions prepared"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-1 text-muted-foreground",
											children: [
												"If ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "font-semibold text-foreground",
													children: resetEmail
												}),
												" is active in this demo, you can sign in immediately using the demo password for your role:"
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
											className: "mt-2 space-y-1 text-xs text-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"Admin: ",
												DEMO_CREDENTIALS.admin.email,
												" /",
												" ",
												DEMO_CREDENTIALS.admin.password
											] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [
												"Doctor: ",
												DEMO_CREDENTIALS.doctor.email,
												" /",
												" ",
												DEMO_CREDENTIALS.doctor.password
											] })]
										})
									]
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								className: "mt-4 w-full",
								onClick: () => {
									setEmail(resetEmail);
									setForgotMode(false);
								},
								children: "Return to Login"
							})]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "mt-5 space-y-4",
							onSubmit: handleReset,
							noValidate: true,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "reset-email",
									className: "mb-1.5 block text-sm font-semibold text-foreground",
									children: "Registered Email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "reset-email",
									type: "email",
									className: inputClass,
									value: resetEmail,
									onChange: (e) => {
										setResetEmail(e.target.value);
										setResetError("");
									},
									placeholder: "doctor@medielixir.com"
								}),
								resetError && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									role: "alert",
									children: resetError
								})
							] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								size: "lg",
								className: "w-full",
								icon: "send",
								children: "Send Reset Link (Demo)"
							})]
						})
					] })]
				})]
			})
		})]
	});
}
var stamp = (d) => `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}00Z`;
var clean = (s = "") => String(s).replace(/([,;\\])/g, "\\$1").replace(/\n/g, "\\n");
var buildICS = (session) => [
	"BEGIN:VCALENDAR",
	"VERSION:2.0",
	"PRODID:-//Medielixir//LMS//EN",
	"BEGIN:VEVENT",
	`UID:${session.id}@medielixir.com`,
	`DTSTAMP:${stamp(/* @__PURE__ */ new Date())}`,
	`DTSTART:${stamp(sessionStart(session))}`,
	`DTEND:${stamp(sessionEnd(session))}`,
	`SUMMARY:${clean(session.title)}`,
	`DESCRIPTION:${clean(`${session.description || ""}\nSpeaker: ${session.speaker}${session.meetUrl ? `\nJoin: ${session.meetUrl}` : ""}`)}`,
	session.meetUrl ? `LOCATION:${clean(session.meetUrl)}` : "LOCATION:Online",
	"END:VEVENT",
	"END:VCALENDAR"
].join("\r\n");
var downloadICS = (session) => downloadFile(`${session.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}.ics`, buildICS(session), "text/calendar;charset=utf-8");
function SessionDetailModal({ session, onClose, onRegistered }) {
	const { currentDoctor, registrations, educators, materials, recordings, settings, registerForSession, setRegistrationStatus, markDownloaded, confirm, toast } = useApp();
	if (!session || !currentDoctor) return null;
	const reg = findRegistration(registrations, currentDoctor.id, session.id);
	const seats = seatsLeft(session, registrations);
	const check = canRegister(session, registrations, currentDoctor.id);
	const educator = educators.find((e) => e.id === session.educatorId);
	const relatedMaterials = materials.filter((m) => m.status === "Published" && m.sessionId === session.id && (m.access === "All Doctors" || reg?.status === "Approved"));
	const relatedRecordings = recordings.filter((v) => v.status === "Published" && v.sessionId === session.id);
	const handleRegister = () => {
		const res = registerForSession(currentDoctor.id, session.id);
		if (!res.ok) {
			toast(res.reason, "error");
			return;
		}
		toast(res.status === "Approved" ? "Registration confirmed! You can now join when the class starts." : "Registration submitted! Status is Pending admin review.");
		if (onRegistered) onRegistered(session, res.status);
	};
	const handleCancel = () => {
		if (!reg) return;
		confirm({
			title: "Cancel registration?",
			danger: true,
			confirmLabel: "Cancel registration",
			message: `Your seat for “${session.title}” will be released. You can register again later if seats are open.`,
			onConfirm: () => {
				setRegistrationStatus(reg.id, "Cancelled");
				toast("Registration cancelled.", "info");
			}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
		title: session.title,
		size: "lg",
		onClose,
		footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: onClose,
				children: "Close"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				icon: "calendarPlus",
				onClick: () => {
					downloadICS(session);
					toast("Calendar event (.ics) downloaded.", "info");
				},
				children: "Add to Calendar"
			}),
			reg?.status === "Approved" && session.meetUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "success",
				icon: "external",
				onClick: () => window.open(session.meetUrl, "_blank", "noopener"),
				children: "Join Google Meet (Demo)"
			}),
			reg && (reg.status === "Pending" || reg.status === "Approved") && settings.allowCancellation && session.status !== "Completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "dangerOutline",
				icon: "x",
				onClick: handleCancel,
				children: "Cancel Registration"
			}),
			check.ok && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				icon: "checkCircle",
				onClick: handleRegister,
				children: "Register Now"
			})
		] }),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "space-y-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-2xl border border-border",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
						src: session.thumbnail,
						alt: session.title,
						className: "h-52 w-full sm:h-64"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: "primary",
							dot: false,
							children: session.specialty
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: session.status }),
						session.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: "warning",
							dot: false,
							children: "Featured Session"
						}),
						reg && reg.status !== "Cancelled" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
							tone: reg.status === "Approved" ? "success" : reg.status === "Pending" ? "warning" : "danger",
							children: ["Your Status: ", reg.status]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm leading-relaxed text-foreground",
					children: session.description
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 rounded-2xl border border-border bg-muted/40 p-4 sm:grid-cols-2 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-muted-foreground uppercase",
							children: "Date"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-bold text-navy",
							children: fmtDate(session.date)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-muted-foreground uppercase",
							children: "Time"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm font-bold text-navy",
							children: [
								fmtTime(session.startTime),
								" – ",
								fmtTime(session.endTime)
							]
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-muted-foreground uppercase",
							children: "Duration"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-bold text-navy",
							children: fmtDuration(session.duration)
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold text-muted-foreground uppercase",
							children: "Available Seats"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "mt-1 text-sm font-bold text-navy",
							children: [
								seats,
								" of ",
								session.maxParticipants,
								" left"
							]
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-3.5 rounded-2xl border border-border p-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						name: session.speaker,
						src: session.speakerImage,
						size: "lg"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs font-semibold text-muted-foreground uppercase",
								children: "Faculty / Speaker"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-0.5 text-base font-bold text-navy",
								children: session.speaker
							}),
							session.speakerDesignation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: session.speakerDesignation
							}),
							educator && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-2 text-xs leading-relaxed text-muted-foreground",
								children: [
									educator.qualification,
									" · ",
									educator.experience,
									" — ",
									educator.bio
								]
							})
						]
					})]
				}),
				reg?.status === "Approved" && session.meetUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-col gap-2 rounded-xl border border-emerald/30 bg-emerald/10 p-4 sm:flex-row sm:items-center sm:justify-between",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold tracking-wide text-navy uppercase",
							children: "Google Meet Link (Demo Mode)"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "truncate text-sm font-medium text-primary",
							children: session.meetUrl
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							icon: "copy",
							onClick: async () => {
								const ok = await copyText(session.meetUrl);
								toast(ok ? "Meeting link copied." : "Could not copy link.", "info");
							},
							children: "Copy Link"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "success",
							size: "sm",
							icon: "external",
							onClick: () => window.open(session.meetUrl, "_blank", "noopener"),
							children: "Launch"
						})]
					})]
				}),
				!check.ok && (!reg || reg.status === "Cancelled") && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2 rounded-xl border border-border bg-muted px-4 py-3 text-sm text-muted-foreground",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "info",
						size: 16,
						className: "text-primary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: check.reason })]
				}),
				relatedMaterials.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-2 text-sm font-bold text-navy",
					children: "Session Learning Materials"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "divide-y divide-border rounded-xl border border-border",
					children: relatedMaterials.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-3 px-4 py-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "truncate text-sm font-semibold text-foreground",
								children: m.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [
									m.category,
									" · ",
									m.fileType
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "outline",
							size: "sm",
							icon: "external",
							onClick: () => {
								markDownloaded(currentDoctor.id, m.id);
								window.open(materialUrl(m), "_blank", "noopener");
								toast(`Opened “${m.title}”.`, "info");
							},
							children: "Open"
						})]
					}, m.id))
				})] }),
				relatedRecordings.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mb-2 text-sm font-bold text-navy",
					children: "Session Recording Available"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [relatedRecordings.map((v) => v.title).join(", "), " — watch it in Recorded Sessions."]
				})] })
			]
		})
	});
}
function DoctorDashboard() {
	const { currentDoctor, sessions, registrations, attendance, recordings, watched, materials, downloads, educators, notifications, content, navigate, markWatched, markDownloaded, markNotificationRead, toast } = useApp();
	const look = useLookups();
	const [detailSession, setDetailSession] = (0, import_react.useState)(null);
	if (!currentDoctor) return null;
	const stats = doctorLearningStats(currentDoctor.id, {
		sessions,
		registrations,
		attendance,
		recordings,
		watched,
		downloads
	});
	const upcomingSessions = sessions.filter((s) => [
		"Live",
		"Upcoming",
		"Published"
	].includes(s.status) && s.date >= today()).sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));
	const activeLive = upcomingSessions.find((s) => s.status === "Live" && findRegistration(registrations, currentDoctor.id, s.id)?.status === "Approved");
	const nextScheduled = activeLive || upcomingSessions.find((s) => findRegistration(registrations, currentDoctor.id, s.id)?.status === "Approved") || upcomingSessions[0];
	const continueLearning = recordings.filter((v) => v.status === "Published" && hasSessionAccess(v, registrations, currentDoctor.id)).sort((a, b) => {
		const aSeen = stats.myWatched.some((w) => w.recordingId === a.id) ? 1 : 0;
		const bSeen = stats.myWatched.some((w) => w.recordingId === b.id) ? 1 : 0;
		if (aSeen !== bSeen) return aSeen - bSeen;
		return Number(b.featured) - Number(a.featured);
	}).slice(0, 3);
	const recommendedMaterials = materials.filter((m) => m.status === "Published").sort((a, b) => {
		const aSpec = look.session[a.sessionId]?.specialty === currentDoctor.specialization ? 1 : 0;
		const bSpec = look.session[b.sessionId]?.specialty === currentDoctor.specialization ? 1 : 0;
		if (aSpec !== bSpec) return bSpec - aSpec;
		return b.publishDate.localeCompare(a.publishDate);
	}).slice(0, 4);
	const visibleNotifications = notifications.filter((n) => notificationVisibleTo(n, currentDoctor, registrations)).sort((a, b) => b.date.localeCompare(a.date));
	const unreadCount = visibleNotifications.filter((n) => !n.readBy.includes(currentDoctor.id)).length;
	const welcomeName = currentDoctor.name.startsWith("Dr.") ? currentDoctor.name : `Dr. ${currentDoctor.name}`;
	const cmeTargetHours = 10;
	const openLesson = (v) => {
		if (!hasSessionAccess(v, registrations, currentDoctor.id)) {
			toast("Approved session registration is required to watch this recording.", "info");
			const ses = look.session[v.sessionId];
			if (ses) setDetailSession(ses);
			return;
		}
		markWatched(currentDoctor.id, v.id);
		navigate("recordings", { watchId: v.id });
	};
	const openMaterial = (m) => {
		if (!hasSessionAccess(m, registrations, currentDoctor.id)) {
			toast("Approved session registration is required to open this resource.", "info");
			const ses = look.session[m.sessionId];
			if (ses) setDetailSession(ses);
			return;
		}
		markDownloaded(currentDoctor.id, m.id);
		window.open(materialUrl(m), "_blank", "noopener");
		toast(`Opened “${m.title}”.`, "info");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [
			content.announcementEnabled && content.announcement && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-2 rounded-2xl border border-primary/25 bg-primary/10 px-4 py-3 text-sm text-navy sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-start gap-2.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "sparkles",
						size: 18,
						className: "mt-0.5 text-primary"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: content.announcement
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: () => navigate("explore"),
					children: "Browse Courses"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "relative overflow-hidden rounded-3xl bg-navy p-6 text-navy-foreground shadow-card sm:p-8 lg:col-span-8",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "graduationCap",
								size: 14
							}), content.welcomeBanner]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl",
							children: ["Welcome Back, ", welcomeName]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm font-semibold text-white/90",
							children: content.heading
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 max-w-2xl text-sm leading-relaxed text-navy-foreground/75",
							children: content.description
						}),
						nextScheduled ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-col gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 sm:flex-row sm:items-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
									src: nextScheduled.thumbnail,
									alt: "",
									className: "h-24 w-full shrink-0 rounded-xl sm:h-18 sm:w-28"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "inline-flex items-center gap-1 rounded-full bg-emerald px-2 py-0.5 text-[10px] font-bold text-navy",
												children: nextScheduled.status === "Live" ? "LIVE CLASSROOM NOW" : "NEXT SCHEDULED CLASS"
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-xs font-semibold text-white/80",
												children: nextScheduled.specialty
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 truncate text-sm font-bold text-white",
											children: nextScheduled.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "truncate text-xs text-navy-foreground/75",
											children: [
												fmtDate(nextScheduled.date),
												" · ",
												fmtTime(nextScheduled.startTime),
												" ·",
												" ",
												nextScheduled.speaker
											]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex shrink-0 gap-2",
									children: activeLive?.meetUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "success",
										size: "sm",
										icon: "external",
										onClick: () => window.open(activeLive.meetUrl, "_blank", "noopener"),
										children: "Join Classroom"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "success",
										size: "sm",
										onClick: () => setDetailSession(nextScheduled),
										children: "View Class"
									})
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "success",
								icon: "compass",
								onClick: () => navigate("explore"),
								children: "Explore Sessions"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								icon: "playCircle",
								className: "border-white/20 bg-white/10 text-white hover:bg-white/20",
								onClick: () => navigate("recordings"),
								children: "Watch Lectures"
							})]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "flex flex-col justify-between lg:col-span-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold tracking-wider text-primary uppercase",
							children: "CME Learning Goal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: "success",
							dot: false,
							children: currentDoctor.specialization
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressRing, {
							value: stats.hoursLearned,
							max: cmeTargetHours,
							size: 76,
							stroke: 7,
							tone: "text-primary",
							centerText: `${stats.hoursLearned}h`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-lg font-extrabold text-navy",
								children: [
									stats.hoursLearned,
									" / ",
									cmeTargetHours,
									" hrs"
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-xs text-muted-foreground",
								children: [fmtDuration(stats.totalMinutes), " completed this cycle"]
							})]
						})]
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid grid-cols-3 gap-2 border-t border-border pt-4 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigate("registrations"),
								className: "rounded-xl bg-muted/60 px-2 py-2.5 hover:bg-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-extrabold text-navy",
									children: stats.activeRegs.length
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-semibold text-muted-foreground",
									children: "Enrolled"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigate("profile"),
								className: "rounded-xl bg-muted/60 px-2 py-2.5 hover:bg-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-extrabold text-emerald",
									children: stats.attended.length
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-semibold text-muted-foreground",
									children: "Attended"
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => navigate("recordings"),
								className: "rounded-xl bg-muted/60 px-2 py-2.5 hover:bg-muted",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-lg font-extrabold text-primary",
									children: stats.myWatched.length
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-semibold text-muted-foreground",
									children: "Watched"
								})]
							})
						]
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				title: "Browse by Medical Specialty",
				subtitle: "Jump directly into live masterclasses and clinical topics in your field.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "sm",
					onClick: () => navigate("explore"),
					children: "Full catalog →"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 flex flex-wrap gap-2",
				children: SPECIALTIES.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => navigate("explore", { specialty: sp }),
					className: `inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-bold transition-colors ${sp === currentDoctor.specialization ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:border-primary/40 hover:bg-primary/5"}`,
					children: [sp === currentDoctor.specialization && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "star",
						size: 12
					}), sp]
				}, sp))
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				title: "Continue Watching Lectures",
				subtitle: "Pick up recorded specialty masterclasses in the classroom theatre.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					size: "sm",
					onClick: () => navigate("recordings"),
					children: "Video Library"
				})
			}), continueLearning.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 grid grid-cols-1 gap-5 md:grid-cols-3",
				children: continueLearning.map((v) => {
					const isWatched = stats.myWatched.some((w) => w.recordingId === v.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => openLesson(v),
							className: "relative block w-full overflow-hidden text-left",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
									src: v.thumbnail,
									alt: v.title,
									icon: "play",
									className: "h-44 w-full"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "absolute inset-0 flex items-center justify-center bg-navy/25 transition-colors group-hover:bg-navy/40",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-12 items-center justify-center rounded-full bg-card/95 text-primary shadow-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: "play",
											size: 18
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute right-3 bottom-3 rounded-md bg-navy/85 px-2 py-0.5 text-xs font-bold text-white",
									children: fmtDuration(v.duration)
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 flex-col p-4",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "primary",
										dot: false,
										children: v.specialty
									}), isWatched && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "success",
										children: "Watched"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2.5 line-clamp-2 text-sm font-bold text-navy",
									children: v.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: v.speaker
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-auto pt-4",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										icon: "playCircle",
										className: "w-full",
										onClick: () => openLesson(v),
										children: isWatched ? "Revisit Lecture" : "Start Lecture"
									})
								})
							]
						})]
					}, v.id);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
				className: "mt-4",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: "playCircle",
					title: "No lectures available",
					text: "Published recordings will appear here."
				})
			})] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Upcoming Live Masterclasses",
					className: "lg:col-span-2",
					padded: false,
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => navigate("explore"),
						children: "Explore all"
					}),
					children: upcomingSessions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: upcomingSessions.slice(0, 4).map((s) => {
							const reg = findRegistration(registrations, currentDoctor.id, s.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex min-w-0 flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:px-5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
										src: s.thumbnail,
										alt: "",
										className: "h-32 w-full shrink-0 rounded-xl sm:h-16 sm:w-24"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "w-full min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex flex-wrap items-center gap-2",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status }),
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
														tone: "primary",
														dot: false,
														children: s.specialty
													}),
													reg && reg.status !== "Cancelled" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: reg.status })
												]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "mt-1 truncate text-sm font-bold text-navy",
												children: s.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "truncate text-xs text-muted-foreground",
												children: [
													fmtDate(s.date),
													" · ",
													fmtTime(s.startTime),
													" · ",
													s.speaker
												]
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "flex shrink-0 items-center gap-2",
										children: s.status === "Live" && reg?.status === "Approved" && s.meetUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "success",
											icon: "external",
											onClick: () => window.open(s.meetUrl, "_blank", "noopener"),
											children: "Join Meet"
										}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => setDetailSession(s),
											children: "Syllabus"
										})
									})
								]
							}, s.id);
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						icon: "calendar",
						title: "No upcoming live classes",
						text: "Check back soon for upcoming clinical sessions."
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: `Notifications${unreadCount ? ` (${unreadCount})` : ""}`,
					padded: false,
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => navigate("notifications"),
						children: "See all"
					}),
					children: visibleNotifications.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: visibleNotifications.slice(0, 4).map((n) => {
							const isRead = n.readBy.includes(currentDoctor.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									if (!isRead) markNotificationRead(n.id, currentDoctor.id);
									navigate("notifications");
								},
								className: `flex w-full items-start gap-3 px-5 py-3.5 text-left hover:bg-muted/50 ${!isRead ? "bg-primary/5" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: `mt-1.5 size-2 shrink-0 rounded-full ${isRead ? "bg-border" : "bg-primary"}` }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-sm font-semibold text-foreground",
											children: n.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "line-clamp-2 text-xs text-muted-foreground",
											children: n.message
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-[11px] text-muted-foreground",
											children: fmtDate(n.date)
										})
									]
								})]
							}) }, n.id);
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
						icon: "bell",
						title: "No notifications",
						text: "Announcements from Medielixir will appear here."
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "space-y-4 lg:col-span-7",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
						title: "Learn from Specialist Faculty",
						subtitle: "Senior Indian clinicians teaching evidence-based care."
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
						children: educators.slice(0, 4).map((ed) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
							className: "flex flex-col justify-between",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: ed.name,
										src: ed.image,
										size: "lg"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "truncate text-sm font-bold text-navy",
												children: ed.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "line-clamp-1 text-xs text-muted-foreground",
												children: ed.designation
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "mt-1.5",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													tone: "primary",
													dot: false,
													children: ed.specialization
												})
											})
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-3 line-clamp-2 text-xs leading-relaxed text-muted-foreground",
									children: [
										ed.qualification,
										" · ",
										ed.experience,
										" — ",
										ed.bio
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									size: "sm",
									variant: "ghost",
									className: "mt-3 justify-start px-0 text-primary",
									onClick: () => navigate("explore", { specialty: ed.specialization }),
									children: [
										"Explore ",
										ed.specialization,
										" classes →"
									]
								})
							]
						}, ed.id))
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Recommended Clinical Guides",
					className: "lg:col-span-5",
					padded: false,
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						size: "sm",
						onClick: () => navigate("materials"),
						children: "All guides"
					}),
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "divide-y divide-border",
						children: recommendedMaterials.map((m) => {
							const opened = downloads.some((d) => d.doctorId === currentDoctor.id && d.materialId === m.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex items-center gap-3 px-5 py-3.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-extrabold text-primary",
										children: m.fileType
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-sm font-semibold text-foreground",
											children: m.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "truncate text-xs text-muted-foreground",
											children: [
												m.category,
												" ",
												opened ? "· Accessed" : ""
											]
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: "outline",
										icon: "download",
										onClick: () => openMaterial(m),
										children: "Open"
									})
								]
							}, m.id);
						})
					})
				})]
			}),
			detailSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionDetailModal, {
				session: detailSession,
				onClose: () => setDetailSession(null)
			})
		]
	});
}
var CATEGORY_ACCENT = {
	"Medical Guideline": "border-t-primary",
	"Presentation Slides": "border-t-navy",
	"Research Paper": "border-t-warning",
	"Study Notes": "border-t-emerald",
	"PDF Document": "border-t-primary",
	"Other Resource": "border-t-muted-foreground"
};
function DoctorMaterials() {
	const { currentDoctor, materials, sessions, registrations, downloads, markDownloaded, toast } = useApp();
	const look = useLookups();
	const [q, setQ] = (0, import_react.useState)("");
	const [category, setCategory] = (0, import_react.useState)("All");
	const [sessionId, setSessionId] = (0, import_react.useState)("All");
	const [detailSession, setDetailSession] = (0, import_react.useState)(null);
	if (!currentDoctor) return null;
	const published = materials.filter((m) => m.status === "Published");
	const rows = published.filter((m) => matches(q, m.title, m.description, m.category, look.session[m.sessionId]?.title) && (category === "All" || m.category === category) && (sessionId === "All" || m.sessionId === sessionId)).sort((a, b) => b.publishDate.localeCompare(a.publishDate));
	const handleOpen = (m) => {
		if (!hasSessionAccess(m, registrations, currentDoctor.id)) {
			toast("Approved registration for the linked session is required to open this file.", "info");
			const ses = look.session[m.sessionId];
			if (ses) setDetailSession(ses);
			return;
		}
		markDownloaded(currentDoctor.id, m.id);
		const url = materialUrl(m);
		if (m.fileUrl && m.fileName) {
			const a = document.createElement("a");
			a.href = url;
			a.download = m.fileName;
			document.body.appendChild(a);
			a.click();
			a.remove();
		} else window.open(url, "_blank", "noopener");
		toast(`Opened “${m.title}”.`, "info");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
			title: "Learning Materials",
			subtitle: "Clinical guidelines, lecture slides, research papers and practice study notes."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mb-4 flex flex-wrap gap-2",
			children: MATERIAL_CATEGORIES.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: () => setCategory(category === c ? "All" : c),
				"aria-pressed": category === c,
				className: `inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${category === c ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
						name: "fileText",
						size: 13
					}),
					c,
					" (",
					published.filter((m) => m.category === c).length,
					")"
				]
			}, c))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: "mb-6",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
						value: q,
						onChange: setQ,
						placeholder: "Search guidelines, slides or papers"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by category",
						value: category,
						onChange: setCategory,
						options: [{
							value: "All",
							label: "All categories"
						}, ...MATERIAL_CATEGORIES]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by related session",
						value: sessionId,
						onChange: setSessionId,
						options: [{
							value: "All",
							label: "All sessions"
						}, ...sessions.map((s) => ({
							value: s.id,
							label: s.title
						}))]
					})
				]
			})
		}),
		rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-5 md:grid-cols-2 xl:grid-cols-3",
			children: rows.map((m) => {
				const unlocked = hasSessionAccess(m, registrations, currentDoctor.id);
				const accessed = downloads.some((d) => d.doctorId === currentDoctor.id && d.materialId === m.id);
				const ses = look.session[m.sessionId];
				const accent = CATEGORY_ACCENT[m.category] || "border-t-primary";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: `flex flex-col border-t-4 ${accent}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-xs font-extrabold text-primary",
								children: m.fileType
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap justify-end gap-1.5",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "navy",
										dot: false,
										children: m.category
									}),
									accessed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "success",
										children: "Accessed"
									}),
									!unlocked && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "warning",
										children: "Registrants Only"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-base font-bold text-navy",
							children: m.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1.5 line-clamp-3 flex-1 text-sm leading-relaxed text-muted-foreground",
							children: m.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-4 space-y-1.5 rounded-xl bg-muted/50 p-3 text-xs text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "truncate",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold text-foreground",
									children: "Course: "
								}), ses ? ses.title : "General Clinical Reference"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-foreground",
								children: "Published: "
							}), fmtDate(m.publishDate)] })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							className: "mt-4 w-full",
							variant: unlocked ? "primary" : "outline",
							icon: unlocked ? "download" : "lock",
							onClick: () => handleOpen(m),
							children: unlocked ? "View / Download" : "View Linked Session"
						})
					]
				}, m.id);
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: "book",
			title: "No learning materials found",
			text: "Try another search term or clear your category filter.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				variant: "outline",
				onClick: () => {
					setQ("");
					setCategory("All");
					setSessionId("All");
				},
				children: "Reset filters"
			})
		}) }),
		detailSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionDetailModal, {
			session: detailSession,
			onClose: () => setDetailSession(null)
		})
	] });
}
var TYPE_ICONS = {
	"Upcoming Session Reminder": "calendar",
	"Registration Confirmation": "checkCircle",
	"Session Cancellation": "alert",
	"New Recording Available": "playCircle",
	"New Learning Material": "book",
	"General Announcement": "bell"
};
function DoctorNotifications() {
	const { currentDoctor, notifications, registrations, markNotificationRead, toast } = useApp();
	const [tab, setTab] = (0, import_react.useState)("All");
	const [type, setType] = (0, import_react.useState)("All");
	const [q, setQ] = (0, import_react.useState)("");
	if (!currentDoctor) return null;
	const visible = notifications.filter((n) => notificationVisibleTo(n, currentDoctor, registrations)).sort((a, b) => b.date.localeCompare(a.date));
	const unreadIds = visible.filter((n) => !n.readBy.includes(currentDoctor.id)).map((n) => n.id);
	const rows = visible.filter((n) => {
		const isRead = n.readBy.includes(currentDoctor.id);
		if (tab === "Unread" && isRead) return false;
		if (type !== "All" && n.type !== type) return false;
		return matches(q, n.title, n.message, n.type);
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
		title: "Notifications",
		subtitle: "Announcements, reminders and updates from the Medielixir academic team.",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
			variant: "outline",
			icon: "checkCircle",
			disabled: !unreadIds.length,
			onClick: () => {
				markNotificationRead(unreadIds, currentDoctor.id);
				toast("All notifications marked as read.", "info");
			},
			children: [
				"Mark All as Read (",
				unreadIds.length,
				")"
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		padded: false,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col gap-3 border-b border-border p-4 lg:flex-row lg:items-center lg:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
				tabs: [{
					value: "All",
					label: `All (${visible.length})`
				}, {
					value: "Unread",
					label: `Unread (${unreadIds.length})`
				}],
				value: tab,
				onChange: setTab
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-2 lg:w-[460px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
					value: q,
					onChange: setQ,
					placeholder: "Search notifications"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
					label: "Filter by notification type",
					value: type,
					onChange: setType,
					options: [{
						value: "All",
						label: "All types"
					}, ...NOTIFICATION_TYPES]
				})]
			})]
		}), rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: rows.map((n) => {
				const isRead = n.readBy.includes(currentDoctor.id);
				const icon = TYPE_ICONS[n.type] || "bell";
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: `flex flex-col gap-4 px-5 py-4 sm:flex-row sm:items-start ${!isRead ? "bg-primary/5" : ""}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `flex size-10 shrink-0 items-center justify-center rounded-xl ${isRead ? "bg-muted text-muted-foreground" : "bg-primary/15 text-primary"}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: icon,
								size: 18
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											tone: isRead ? "neutral" : "primary",
											dot: !isRead,
											children: isRead ? "Read" : "Unread"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											tone: "navy",
											dot: false,
											children: n.type
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs text-muted-foreground",
											children: fmtDate(n.date)
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-2 text-base font-bold text-navy",
									children: n.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-sm leading-relaxed text-muted-foreground",
									children: n.message
								})
							]
						}),
						!isRead && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							size: "sm",
							variant: "outline",
							icon: "check",
							className: "shrink-0",
							onClick: () => {
								markNotificationRead(n.id, currentDoctor.id);
								toast("Marked as read.", "info");
							},
							children: "Mark Read"
						})
					]
				}, n.id);
			})
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
			icon: "bell",
			title: tab === "Unread" ? "No unread notifications" : "No notifications match",
			text: tab === "Unread" ? "You have read every notification." : "Try clearing your search or type filter."
		})]
	})] });
}
function DoctorProfilePage() {
	const { currentDoctor, doctors, sessions, registrations, attendance, watched, downloads, recordings, materials, save, toast } = useApp();
	const look = useLookups();
	const [form, setForm] = (0, import_react.useState)(currentDoctor || {});
	const [errors, setErrors] = (0, import_react.useState)({});
	(0, import_react.useEffect)(() => {
		if (currentDoctor) setForm(currentDoctor);
	}, [currentDoctor]);
	if (!currentDoctor) return null;
	const stats = doctorLearningStats(currentDoctor.id, {
		sessions,
		registrations,
		attendance,
		recordings,
		watched,
		downloads
	});
	const specialtyBreakdown = Object.entries([...stats.attended.map((a) => ({
		sp: look.session[a.sessionId]?.specialty,
		mins: look.session[a.sessionId]?.duration || 0
	})), ...stats.myWatched.map((w) => {
		const rec = recordings.find((v) => v.id === w.recordingId);
		return {
			sp: rec?.specialty,
			mins: rec?.duration || 0
		};
	})].reduce((acc, item) => {
		if (item.sp) acc[item.sp] = (acc[item.sp] || 0) + item.mins;
		return acc;
	}, {})).map(([label, value]) => ({
		label,
		value,
		display: fmtDuration(value)
	})).sort((a, b) => b.value - a.value);
	const update = (key, value) => {
		setForm((f) => ({
			...f,
			[key]: value
		}));
		setErrors((e) => ({
			...e,
			[key]: void 0
		}));
	};
	const handleSave = (e) => {
		e.preventDefault();
		const errs = {};
		if (!form.name?.trim()) errs.name = "Doctor name is required.";
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((form.email || "").trim())) errs.email = "Enter a valid email address.";
		else if (doctors.some((d) => d.id !== currentDoctor.id && d.email.toLowerCase() === form.email.trim().toLowerCase())) errs.email = "This email is already used by another doctor.";
		if (String(form.phone || "").replace(/\D/g, "").length < 10) errs.phone = "Enter a valid phone number.";
		if (!form.regNo?.trim()) errs.regNo = "Medical registration number is required.";
		if (!form.specialization) errs.specialization = "Specialization is required.";
		if (!form.city?.trim()) errs.city = "City is required.";
		if (form.avatar?.trim() && !/^https?:\/\/\S+$/i.test(form.avatar.trim())) errs.avatar = "Enter a full URL starting with http:// or https://";
		setErrors(errs);
		if (Object.keys(errs).length) return;
		save("doctors", {
			...currentDoctor,
			...form
		}, "d");
		toast("Your profile has been updated.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "My Profile",
				subtitle: "Manage your medical credentials and review your continuing medical education transcript."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 sm:flex-row sm:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
						name: currentDoctor.name,
						src: currentDoctor.avatar,
						size: "xl"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl font-extrabold tracking-tight text-navy",
									children: currentDoctor.name
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: currentDoctor.status })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-sm text-muted-foreground",
								children: [
									currentDoctor.specialization,
									" · ",
									currentDoctor.qualification || "Physician",
									" ·",
									" ",
									currentDoctor.hospital || currentDoctor.city
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1 text-xs text-muted-foreground",
								children: [
									"Medical Reg. No:",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: currentDoctor.regNo
									}),
									" · Member since ",
									fmtDate(currentDoctor.registrationDate)
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 rounded-2xl border border-border bg-muted/40 px-4 py-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressRing, {
							value: stats.hoursLearned,
							max: 10,
							size: 56,
							stroke: 5,
							centerText: `${stats.hoursLearned}h`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-bold text-navy uppercase",
							children: "CME Goal"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [stats.hoursLearned, " / 10 hrs"]
						})] })]
					})
				]
			}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: "checkCircle",
						label: "Sessions Attended",
						value: stats.attended.length,
						tone: "emerald"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: "clock",
						label: "Hours Learned",
						value: `${stats.hoursLearned} hrs`,
						hint: fmtDuration(stats.totalMinutes)
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: "playCircle",
						label: "Recordings Watched",
						value: stats.myWatched.length,
						tone: "navy"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatCard, {
						icon: "book",
						label: "Resources Accessed",
						value: stats.myDownloads.length,
						tone: "warning"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_380px]",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
					title: "Edit Profile Details",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSave,
						className: "grid grid-cols-1 gap-4 sm:grid-cols-2",
						noValidate: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "p-name",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Doctor Name"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "p-name",
									className: inputClass,
									value: form.name || "",
									onChange: (e) => update("name", e.target.value)
								}),
								errors.name && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.name
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "p-email",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "p-email",
									type: "email",
									className: inputClass,
									value: form.email || "",
									onChange: (e) => update("email", e.target.value)
								}),
								errors.email && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.email
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "p-phone",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Phone"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "p-phone",
									className: inputClass,
									value: form.phone || "",
									onChange: (e) => update("phone", e.target.value)
								}),
								errors.phone && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.phone
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "p-reg",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Medical Registration Number"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "p-reg",
									className: inputClass,
									value: form.regNo || "",
									onChange: (e) => update("regNo", e.target.value)
								}),
								errors.regNo && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.regNo
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "p-spec",
									className: "mb-1.5 block text-sm font-semibold",
									children: "Specialization"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
									label: "Specialization",
									value: form.specialization || "",
									onChange: (val) => update("specialization", val),
									options: SPECIALTIES
								}),
								errors.specialization && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.specialization
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
									htmlFor: "p-city",
									className: "mb-1.5 block text-sm font-semibold",
									children: "City"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									id: "p-city",
									className: inputClass,
									value: form.city || "",
									onChange: (e) => update("city", e.target.value)
								}),
								errors.city && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs font-medium text-destructive",
									children: errors.city
								})
							] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "p-hosp",
								className: "mb-1.5 block text-sm font-semibold",
								children: "Hospital / Clinic"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "p-hosp",
								className: inputClass,
								value: form.hospital || "",
								onChange: (e) => update("hospital", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "p-qual",
								className: "mb-1.5 block text-sm font-semibold",
								children: "Qualification"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								id: "p-qual",
								className: inputClass,
								value: form.qualification || "",
								onChange: (e) => update("qualification", e.target.value)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										htmlFor: "p-avatar",
										className: "mb-1.5 block text-sm font-semibold",
										children: "Profile Image URL"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										id: "p-avatar",
										type: "url",
										className: inputClass,
										value: form.avatar || "",
										onChange: (e) => update("avatar", e.target.value),
										placeholder: "https://…"
									}),
									errors.avatar && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-1 text-xs font-medium text-destructive",
										children: errors.avatar
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex justify-end sm:col-span-2",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									type: "submit",
									icon: "check",
									children: "Save Profile Changes"
								})
							})
						]
					})
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0 space-y-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							title: "Learning by Medical Specialty",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BarList, {
								data: specialtyBreakdown,
								empty: "Complete a session or lecture to view specialty hours."
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							title: "Recent Attended Sessions",
							padded: false,
							children: stats.attended.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
								className: "divide-y divide-border",
								children: stats.attended.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "px-5 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "truncate text-sm font-semibold text-foreground",
										children: look.session[a.sessionId]?.title
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "text-xs text-muted-foreground",
										children: [
											fmtDate(look.session[a.sessionId]?.date),
											" · ",
											a.source
										]
									})]
								}, a.id))
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-5 py-6 text-center text-sm text-muted-foreground",
								children: "No attended sessions yet."
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
							title: "Watched & Accessed History",
							padded: false,
							children: stats.myWatched.length || stats.myDownloads.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "divide-y divide-border",
								children: [stats.myWatched.slice(0, 4).map((w) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "px-5 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate text-sm font-semibold text-foreground",
										children: ["Watched: ", recordings.find((v) => v.id === w.recordingId)?.title]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: fmtDate(w.date)
									})]
								}, w.id)), stats.myDownloads.slice(0, 4).map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
									className: "px-5 py-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate text-sm font-semibold text-foreground",
										children: ["Opened: ", materials.find((m) => m.id === d.materialId)?.title]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: fmtDate(d.date)
									})]
								}, d.id))]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "px-5 py-6 text-center text-sm text-muted-foreground",
								children: "No recordings or materials accessed yet."
							})
						})
					]
				})]
			})
		]
	});
}
function ExploreSessions() {
	const { currentDoctor, sessions, registrations, materials, params, registerForSession, navigate, toast } = useApp();
	const [q, setQ] = (0, import_react.useState)(params.q || "");
	const [specialty, setSpecialty] = (0, import_react.useState)(params.specialty || "All");
	const [statusTab, setStatusTab] = (0, import_react.useState)("All");
	const [dateFilter, setDateFilter] = (0, import_react.useState)("");
	const [detailSession, setDetailSession] = (0, import_react.useState)(null);
	const [confirmed, setConfirmed] = (0, import_react.useState)(null);
	if (!currentDoctor) return null;
	const visibleStatuses = [
		"Live",
		"Upcoming",
		"Published",
		"Completed",
		"Cancelled"
	];
	const rows = sessions.filter((s) => s.status !== "Draft").filter((s) => {
		if (statusTab === "Open" && ![
			"Live",
			"Upcoming",
			"Published"
		].includes(s.status)) return false;
		if (statusTab !== "All" && statusTab !== "Open" && s.status !== statusTab) return false;
		return matches(q, s.title, s.description, s.speaker, s.specialty) && (specialty === "All" || s.specialty === specialty) && (!dateFilter || s.date === dateFilter);
	}).sort((a, b) => {
		if (a.status === "Live" && b.status !== "Live") return -1;
		if (b.status === "Live" && a.status !== "Live") return 1;
		if (a.featured !== b.featured) return Number(b.featured) - Number(a.featured);
		return (a.date + a.startTime).localeCompare(b.date + b.startTime);
	});
	const handleRegister = (s) => {
		const res = registerForSession(currentDoctor.id, s.id);
		if (!res.ok) {
			toast(res.reason, "error");
			return;
		}
		setConfirmed({
			session: s,
			status: res.status
		});
		toast(res.status === "Approved" ? `Confirmed for “${s.title}”.` : `Registered for “${s.title}” (Pending approval).`);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Explore Sessions",
				subtitle: "Discover live clinical masterclasses and interactive CME courses led by senior specialists.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					icon: "clipboard",
					onClick: () => navigate("registrations"),
					children: "My Learning Schedule"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSpecialty("All"),
					"aria-pressed": specialty === "All",
					className: `rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${specialty === "All" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`,
					children: "All Specialties"
				}), SPECIALTIES.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSpecialty(specialty === sp ? "All" : sp),
					"aria-pressed": specialty === sp,
					className: `rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${specialty === sp ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`,
					children: sp
				}, sp))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					tabs: [
						{
							value: "All",
							label: "All Sessions"
						},
						{
							value: "Open",
							label: "Live & Upcoming"
						},
						...visibleStatuses.slice(3).map((st) => ({
							value: st,
							label: st
						}))
					],
					value: statusTab,
					onChange: setStatusTab
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid gap-3 sm:grid-cols-3 lg:w-[540px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
							value: q,
							onChange: setQ,
							placeholder: "Search topic or faculty"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
							label: "Filter by session status",
							value: statusTab,
							onChange: setStatusTab,
							options: [
								{
									value: "All",
									label: "All statuses"
								},
								{
									value: "Open",
									label: "Live & Upcoming"
								},
								...visibleStatuses
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "date",
								"aria-label": "Filter by session date",
								value: dateFilter,
								onChange: (e) => setDateFilter(e.target.value),
								className: inputClass
							}), dateFilter && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								size: "sm",
								onClick: () => setDateFilter(""),
								children: "Clear"
							})]
						})
					]
				})]
			}) }),
			rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-2 xl:grid-cols-3",
				children: rows.map((s) => {
					const reg = findRegistration(registrations, currentDoctor.id, s.id);
					const seats = seatsLeft(s, registrations);
					const taken = registrations.filter((r) => r.sessionId === s.id && holdsSeat(r)).length;
					const guideCount = materials.filter((m) => m.status === "Published" && m.sessionId === s.id).length;
					const check = canRegister(s, registrations, currentDoctor.id, today());
					const isRegistered = reg && reg.status !== "Cancelled";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
									src: s.thumbnail,
									alt: s.title,
									className: "h-44 w-full"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-navy/85 via-navy/25 to-transparent" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute top-3 left-3 flex flex-wrap gap-1.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-card/95 shadow-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status })
									}), s.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full bg-card/95 shadow-xs",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
											tone: "warning",
											dot: false,
											children: "Featured"
										})
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "absolute right-3 bottom-3 left-3 flex items-center justify-between text-xs font-bold text-white",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
										fmtDate(s.date),
										" · ",
										fmtTime(s.startTime)
									] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-md bg-white/15 px-2 py-0.5 backdrop-blur-xs",
										children: fmtDuration(s.duration)
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 flex-col p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "primary",
										dot: false,
										children: s.specialty
									}), guideCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: "fileText",
												size: 13,
												className: "text-primary"
											}),
											guideCount,
											" ",
											guideCount === 1 ? "guide" : "guides"
										]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 line-clamp-2 text-lg font-bold text-navy",
									children: s.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 line-clamp-2 text-sm text-muted-foreground",
									children: s.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
										name: s.speaker,
										src: s.speakerImage,
										size: "sm"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-sm font-semibold text-foreground",
											children: s.speaker
										}), s.speakerDesignation && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "truncate text-xs text-muted-foreground",
											children: s.speakerDesignation
										})]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 space-y-1.5 rounded-xl bg-muted/50 p-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center justify-between text-xs",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold text-muted-foreground",
											children: "Cohort Seats"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "font-bold text-navy",
											children: [
												seats,
												" of ",
												s.maxParticipants,
												" left"
											]
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressBar, {
										value: taken,
										max: Number(s.maxParticipants || 1),
										tone: seats < 15 ? "bg-warning" : "bg-primary"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-4 flex items-center justify-between gap-2 border-t border-border pt-4",
									children: isRegistered ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xs font-semibold text-muted-foreground",
											children: "Enrollment:"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: reg.status })]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: check.ok ? "Open for enrollment" : check.reason
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3 grid grid-cols-2 gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "outline",
										size: "sm",
										onClick: () => setDetailSession(s),
										children: "View Details"
									}), isRegistered ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "sm",
										icon: "checkCircle",
										onClick: () => navigate("registrations"),
										children: "Registered"
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										disabled: !check.ok,
										onClick: () => handleRegister(s),
										children: "Register Now"
									})]
								})
							]
						})]
					}, s.id);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "search",
				title: "No matching courses",
				text: "Try selecting another medical specialty or clearing your filters.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => {
						setQ("");
						setSpecialty("All");
						setStatusTab("All");
						setDateFilter("");
					},
					children: "Reset filters"
				})
			}) }),
			detailSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionDetailModal, {
				session: detailSession,
				onClose: () => setDetailSession(null),
				onRegistered: (s, st) => {
					setDetailSession(null);
					setConfirmed({
						session: s,
						status: st
					});
				}
			}),
			confirmed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Modal, {
				title: "Registration Confirmation",
				size: "sm",
				onClose: () => setConfirmed(null),
				footer: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => setConfirmed(null),
					children: "Close"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => {
						setConfirmed(null);
						navigate("registrations");
					},
					children: "Go to My Registrations"
				})] }),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3 text-sm",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-success",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "checkCircle",
								size: 20
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-bold text-navy",
								children: "Enrollment confirmed!"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold text-foreground",
							children: confirmed.session.title
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-muted-foreground",
							children: [
								fmtDate(confirmed.session.date),
								" · ",
								fmtTime(confirmed.session.startTime),
								" ·",
								" ",
								confirmed.session.speaker
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 pt-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-semibold text-muted-foreground",
								children: "Current Status:"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: confirmed.status })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "rounded-lg bg-muted p-3 text-xs text-muted-foreground",
							children: confirmed.status === "Approved" ? "Your seat is approved. You can enter the classroom directly from My Registrations or Live Classes." : "Your enrollment is pending admin approval. Once approved, the Google Meet classroom link unlocks automatically."
						})
					]
				})
			})
		]
	});
}
function LiveClasses() {
	const { currentDoctor, sessions, registrations, materials, registerForSession, navigate, toast } = useApp();
	const [now, setNow] = (0, import_react.useState)(() => Date.now());
	const [detailSession, setDetailSession] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => setNow(Date.now()), 1e3);
		return () => clearInterval(timer);
	}, []);
	if (!currentDoctor) return null;
	const liveSessions = sessions.filter((s) => s.status === "Live");
	const upcomingClasses = sessions.filter((s) => ["Upcoming", "Published"].includes(s.status) && s.date >= today()).sort((a, b) => (a.date + a.startTime).localeCompare(b.date + b.startTime));
	const renderCard = (s, isLive) => {
		const reg = findRegistration(registrations, currentDoctor.id, s.id);
		const isApproved = reg?.status === "Approved";
		const check = canRegister(s, registrations, currentDoctor.id);
		const ms = sessionStart(s).getTime() - now;
		const guides = materials.filter((m) => m.status === "Published" && m.sessionId === s.id).length;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
			className: isLive ? "border-primary/40" : "",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-5 lg:flex-row lg:items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative shrink-0",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
							src: s.thumbnail,
							alt: s.title,
							className: "h-40 w-full rounded-xl lg:h-36 lg:w-56"
						}), isLive && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full bg-destructive px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-1.5 animate-pulse rounded-full bg-white" }), "ON AIR"]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "min-w-0 flex-1 space-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "primary",
										dot: false,
										children: s.specialty
									}),
									reg && reg.status !== "Cancelled" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Badge, {
										tone: isApproved ? "success" : reg.status === "Pending" ? "warning" : "danger",
										children: ["Enrollment: ", reg.status]
									}),
									guides > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: "fileText",
												size: 13,
												className: "text-primary"
											}),
											guides,
											" prep ",
											guides === 1 ? "guide" : "guides"
										]
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-lg font-extrabold text-navy",
								children: s.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "line-clamp-2 text-sm text-muted-foreground",
								children: s.description
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm text-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
											name: s.speaker,
											src: s.speakerImage,
											size: "sm"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "font-semibold",
											children: s.speaker
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 text-muted-foreground",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: "calendar",
											size: 15,
											className: "text-primary"
										}), fmtDate(s.date)]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "inline-flex items-center gap-1.5 text-muted-foreground",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: "clock",
												size: 15,
												className: "text-primary"
											}),
											fmtTime(s.startTime),
											" – ",
											fmtTime(s.endTime),
											" (",
											fmtDuration(s.duration),
											")"
										]
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex shrink-0 flex-col gap-2.5 border-t border-border pt-4 lg:w-64 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "rounded-xl bg-muted/60 px-3.5 py-2.5 text-center",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-[11px] font-bold tracking-wide text-muted-foreground uppercase",
									children: isLive ? "Live Classroom" : "Starts In"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: `mt-0.5 font-mono text-base font-extrabold ${isLive ? "text-destructive" : "text-navy"}`,
									children: isLive ? "Live in progress" : fmtCountdown(ms)
								})]
							}),
							isApproved ? s.meetUrl ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: isLive ? "success" : "primary",
								icon: "external",
								onClick: () => window.open(s.meetUrl, "_blank", "noopener"),
								children: "Join Google Meet (Demo)"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								disabled: true,
								children: "Meeting link pending"
							}) : reg?.status === "Pending" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								disabled: true,
								children: "Awaiting Admin Approval"
							}) : check.ok ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								icon: "checkCircle",
								onClick: () => {
									const res = registerForSession(currentDoctor.id, s.id);
									if (!res.ok) toast(res.reason, "error");
									else toast(res.status === "Approved" ? "Approved! You can join now." : "Registered! Pending admin approval.");
								},
								children: "Register to Join"
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								onClick: () => setDetailSession(s),
								children: "View Syllabus"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-2 gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									onClick: () => setDetailSession(s),
									children: "Syllabus"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "outline",
									size: "sm",
									icon: "calendarPlus",
									onClick: () => {
										downloadICS(s);
										toast("Calendar file (.ics) downloaded.", "info");
									},
									children: "Calendar"
								})]
							})
						]
					})
				]
			})
		}, s.id);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Live Classes",
				subtitle: "Enter live faculty-led classrooms and track countdowns for your upcoming sessions.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					icon: "clipboard",
					onClick: () => navigate("registrations"),
					children: "My Registrations"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DemoNote, { children: "Google Meet links open sample demonstration URLs in a new tab. Only doctors with an Approved registration see the Join Google Meet button." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2.5 animate-pulse rounded-full bg-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "text-lg font-extrabold text-navy",
						children: [
							"Currently Live (",
							liveSessions.length,
							")"
						]
					})]
				}), liveSessions.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: liveSessions.map((s) => renderCard(s, true))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: "video",
					title: "No live classes right now",
					text: "Check the upcoming schedule below or explore recorded lectures."
				}) })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "text-lg font-extrabold text-navy",
					children: [
						"Upcoming Classes (",
						upcomingClasses.length,
						")"
					]
				}), upcomingClasses.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "space-y-4",
					children: upcomingClasses.map((s) => renderCard(s, false))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
					icon: "calendar",
					title: "No upcoming classes scheduled",
					text: "Explore the full session catalog or watch recorded lectures."
				}) })]
			}),
			detailSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionDetailModal, {
				session: detailSession,
				onClose: () => setDetailSession(null)
			})
		]
	});
}
function MyRegistrations() {
	const { currentDoctor, registrations, materials, settings, setRegistrationStatus, navigate, confirm, toast } = useApp();
	const look = useLookups();
	const [q, setQ] = (0, import_react.useState)("");
	const [status, setStatus] = (0, import_react.useState)("All");
	const [detailSession, setDetailSession] = (0, import_react.useState)(null);
	if (!currentDoctor) return null;
	const allMine = registrations.filter((r) => r.doctorId === currentDoctor.id).map((r) => ({
		...r,
		session: look.session[r.sessionId]
	})).filter((r) => r.session).sort((a, b) => (b.session.date + b.session.startTime).localeCompare(a.session.date + a.session.startTime));
	const rows = allMine.filter((r) => matches(q, r.session.title, r.session.speaker, r.session.specialty) && (status === "All" || r.status === status));
	const cancelReg = (r) => {
		confirm({
			title: "Cancel registration?",
			danger: true,
			confirmLabel: "Cancel registration",
			message: `Cancel your enrollment for “${r.session.title}”? Your seat will be released.`,
			onConfirm: () => {
				setRegistrationStatus(r.id, "Cancelled");
				toast("Registration cancelled.", "info");
			}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "My Registrations",
				subtitle: "Your enrolled clinical classes, upcoming schedule, calendar exports and classroom links.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					icon: "compass",
					onClick: () => navigate("explore"),
					children: "Explore Courses"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tabs, {
					tabs: [
						{
							value: "All",
							label: `All (${allMine.length})`
						},
						{
							value: "Approved",
							label: `Approved (${allMine.filter((r) => r.status === "Approved").length})`
						},
						{
							value: "Pending",
							label: `Pending (${allMine.filter((r) => r.status === "Pending").length})`
						},
						{
							value: "Cancelled",
							label: `Cancelled (${allMine.filter((r) => r.status === "Cancelled").length})`
						}
					],
					value: status,
					onChange: setStatus
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
					value: q,
					onChange: setQ,
					placeholder: "Search your enrolled classes",
					className: "lg:w-80"
				})]
			}) }),
			rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: rows.map((r) => {
					const s = r.session;
					const guideCount = materials.filter((m) => m.status === "Published" && m.sessionId === s.id).length;
					const monthShort = parseISO(s.date).toLocaleDateString("en-IN", { month: "short" });
					const canJoin = r.status === "Approved" && Boolean(s.meetUrl);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, {
						className: "overflow-hidden",
						padded: false,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3 sm:shrink-0",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex h-20 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-primary/10 text-primary",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-xl leading-none font-extrabold",
											children: Number(s.date.slice(8))
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-1 text-[11px] font-bold uppercase",
											children: monthShort
										})]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
										src: s.thumbnail,
										alt: s.title,
										className: "h-20 w-32 shrink-0 rounded-xl"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1 space-y-1.5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-2",
											children: [
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: r.status }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StatusBadge, { status: s.status }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
													tone: "primary",
													dot: false,
													children: s.specialty
												}),
												guideCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
													className: "inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground",
													children: [
														/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
															name: "fileText",
															size: 13,
															className: "text-primary"
														}),
														guideCount,
														" study ",
														guideCount === 1 ? "guide" : "guides"
													]
												})
											]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											type: "button",
											onClick: () => setDetailSession(s),
											className: "block text-left text-base font-extrabold text-navy hover:text-primary",
											children: s.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1.5 font-medium text-foreground",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
													name: s.speaker,
													src: s.speakerImage,
													size: "sm"
												}), s.speaker]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "inline-flex items-center gap-1",
												children: [
													/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
														name: "clock",
														size: 13,
														className: "text-primary"
													}),
													fmtDate(s.date),
													" · ",
													fmtTime(s.startTime),
													" – ",
													fmtTime(s.endTime),
													" (",
													fmtDuration(s.duration),
													")"
												]
											})]
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center gap-2 border-t border-border pt-3 lg:shrink-0 lg:border-t-0 lg:pt-0",
									children: [
										canJoin ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: s.status === "Live" ? "success" : "primary",
											icon: "external",
											onClick: () => window.open(s.meetUrl, "_blank", "noopener"),
											children: "Join Meet (Demo)"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											icon: "copy",
											onClick: async () => {
												const ok = await copyText(s.meetUrl);
												toast(ok ? "Meeting link copied." : "Could not copy link.", "info");
											},
											children: "Copy"
										})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "rounded-lg bg-muted px-3 py-1.5 text-xs font-medium text-muted-foreground",
											children: r.status === "Approved" ? "Link pending" : "Link unlocks on approval"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											icon: "calendarPlus",
											onClick: () => {
												downloadICS(s);
												toast("Calendar event (.ics) downloaded.", "info");
											},
											children: "Calendar"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "outline",
											onClick: () => setDetailSession(s),
											children: "Syllabus"
										}),
										settings.allowCancellation && (r.status === "Pending" || r.status === "Approved") && s.status !== "Completed" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											size: "sm",
											variant: "dangerOutline",
											icon: "x",
											onClick: () => cancelReg(r),
											children: "Cancel"
										})
									]
								})
							]
						})
					}, r.id);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "clipboard",
				title: "No enrolled classes found",
				text: "Browse upcoming clinical masterclasses in Explore Sessions to reserve your seat.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					onClick: () => navigate("explore"),
					children: "Explore Sessions"
				})
			}) }),
			detailSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionDetailModal, {
				session: detailSession,
				onClose: () => setDetailSession(null)
			})
		]
	});
}
function LessonPlayer({ recording, onBack, onSelectRecording }) {
	const { currentDoctor, recordings, materials, registrations, educators, watched, studyNotes, markWatched, markDownloaded, saveStudyNote, toast } = useApp();
	const look = useLookups();
	const [tab, setTab] = (0, import_react.useState)("resources");
	const [videoErr, setVideoErr] = (0, import_react.useState)(false);
	const noteKey = currentDoctor ? `${currentDoctor.id}:${recording.id}` : "";
	const [noteDraft, setNoteDraft] = (0, import_react.useState)(() => studyNotes[noteKey] || "");
	if (!currentDoctor) return null;
	const isWatched = watched.some((w) => w.doctorId === currentDoctor.id && w.recordingId === recording.id);
	const faculty = educators.find((e) => e.name === recording.speaker);
	const relatedMaterials = materials.filter((m) => {
		if (m.status !== "Published") return false;
		const matchSession = recording.sessionId && m.sessionId === recording.sessionId;
		const matchSpec = look.session[m.sessionId]?.specialty === recording.specialty;
		if (!matchSession && !matchSpec) return false;
		return hasSessionAccess(m, registrations, currentDoctor.id);
	});
	const upNext = recordings.filter((v) => v.status === "Published" && v.id !== recording.id && hasSessionAccess(v, registrations, currentDoctor.id)).sort((a, b) => {
		const aMatch = a.specialty === recording.specialty ? 1 : 0;
		const bMatch = b.specialty === recording.specialty ? 1 : 0;
		if (aMatch !== bMatch) return bMatch - aMatch;
		return b.sessionDate.localeCompare(a.sessionDate);
	});
	const handleSaveNotes = (e) => {
		e.preventDefault();
		saveStudyNote(currentDoctor.id, recording.id, noteDraft);
		toast("Study notes saved for this session.");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				onClick: onBack,
				className: "inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					name: "chevronLeft",
					size: 16
				}), " Back to Recorded Library"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: "primary",
					dot: false,
					children: recording.specialty
				}), isWatched && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
					tone: "success",
					children: "Completed"
				})]
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_360px]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0 space-y-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "overflow-hidden rounded-2xl border border-border bg-navy shadow-card",
					children: videoErr ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex aspect-video w-full flex-col items-center justify-center px-6 text-center text-navy-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: "playCircle",
								size: 44,
								className: "text-emerald"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-base font-bold",
								children: "Video stream unavailable"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 max-w-md text-sm text-navy-foreground/75",
								children: "The sample lecture video could not be loaded in this browser. You can open the URL directly below."
							}),
							recording.videoUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "sm",
								icon: "external",
								className: "mt-4",
								onClick: () => window.open(recording.videoUrl, "_blank", "noopener"),
								children: "Open video URL"
							})
						]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
						src: recording.videoUrl,
						poster: recording.thumbnail || void 0,
						controls: true,
						preload: "metadata",
						onError: () => setVideoErr(true),
						className: "aspect-video w-full bg-navy",
						children: "Your browser cannot play this video."
					}, recording.videoUrl)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-xl font-extrabold tracking-tight text-navy sm:text-2xl",
								children: recording.title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-1.5 text-sm text-muted-foreground",
								children: [
									"Recorded ",
									fmtDate(recording.sessionDate),
									" · ",
									fmtDuration(recording.duration),
									" · Demo lecture playback"
								]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
							tone: "success",
							children: "Watched ✓"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-sm leading-relaxed text-foreground",
						children: recording.description
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 flex items-start gap-3.5 rounded-2xl border border-border bg-muted/40 p-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
							name: recording.speaker,
							src: faculty?.image,
							size: "lg"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "min-w-0 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs font-bold tracking-wide text-primary uppercase",
									children: "Course Faculty"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-0.5 text-base font-bold text-navy",
									children: recording.speaker
								}),
								faculty ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs font-medium text-muted-foreground",
									children: [
										faculty.designation,
										" · ",
										faculty.qualification,
										" · ",
										faculty.experience
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 text-xs leading-relaxed text-muted-foreground",
									children: faculty.bio
								})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-xs text-muted-foreground",
									children: [recording.specialty, " Specialist"]
								})
							]
						})]
					})
				] })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
				padded: false,
				className: "h-fit",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "grid grid-cols-3 border-b border-border p-1.5",
						role: "tablist",
						children: [
							{
								id: "resources",
								label: `Guides (${relatedMaterials.length})`
							},
							{
								id: "notes",
								label: "Study Notes"
							},
							{
								id: "queue",
								label: `Up Next (${upNext.length})`
							}
						].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": tab === item.id,
							onClick: () => setTab(item.id),
							className: `rounded-lg px-2 py-2 text-xs font-bold transition-colors ${tab === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`,
							children: item.label
						}, item.id))
					}),
					tab === "resources" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "p-4",
						children: relatedMaterials.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "space-y-3",
							children: relatedMaterials.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "rounded-xl border border-border p-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-start gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-[10px] font-extrabold text-primary",
										children: m.fileType
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "text-sm font-bold text-navy",
											children: m.title
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 text-xs text-muted-foreground",
											children: m.category
										})]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									size: "sm",
									variant: "outline",
									icon: "download",
									className: "mt-3 w-full",
									onClick: () => {
										markDownloaded(currentDoctor.id, m.id);
										window.open(materialUrl(m), "_blank", "noopener");
										toast(`Opened “${m.title}”.`, "info");
									},
									children: "Open Resource"
								})]
							}, m.id))
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "py-8 text-center text-sm text-muted-foreground",
							children: "No downloadable materials linked to this lecture."
						})
					}),
					tab === "notes" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						onSubmit: handleSaveNotes,
						className: "space-y-3 p-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "lesson-notes",
								className: "block text-xs font-bold text-navy uppercase",
								children: "Personal Clinical Notes"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "lesson-notes",
								rows: 8,
								value: noteDraft,
								onChange: (e) => setNoteDraft(e.target.value),
								placeholder: "Write key takeaways, dosing protocols, or clinical pearls from this lecture…",
								className: "w-full rounded-xl border border-border bg-background p-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/15"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-muted-foreground",
								children: "Notes are saved in session state for this demo visit."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								size: "sm",
								icon: "check",
								className: "w-full",
								children: "Save Notes"
							})
						]
					}),
					tab === "queue" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "max-h-[520px] divide-y divide-border overflow-y-auto",
						children: upNext.map((v) => {
							const seen = watched.some((w) => w.doctorId === currentDoctor.id && w.recordingId === v.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => {
									markWatched(currentDoctor.id, v.id);
									onSelectRecording(v);
								},
								className: "flex w-full items-start gap-3 p-3.5 text-left hover:bg-muted/60",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
									src: v.thumbnail,
									alt: "",
									icon: "play",
									className: "h-14 w-22 shrink-0 rounded-lg"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "min-w-0 flex-1",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "flex items-center gap-1.5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "text-[11px] font-bold text-primary",
												children: v.specialty
											}), seen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: "checkCircle",
												size: 12,
												className: "text-success"
											})]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-0.5 line-clamp-2 text-xs font-bold text-navy",
											children: v.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "mt-0.5 truncate text-[11px] text-muted-foreground",
											children: [
												v.speaker,
												" · ",
												fmtDuration(v.duration)
											]
										})
									]
								})]
							}) }, v.id);
						})
					})
				]
			})]
		})]
	});
}
function RecordedSessions() {
	const { currentDoctor, recordings, watched, registrations, materials, params, markWatched, toast } = useApp();
	const look = useLookups();
	const [q, setQ] = (0, import_react.useState)("");
	const [specialty, setSpecialty] = (0, import_react.useState)(params.specialty || "All");
	const [sort, setSort] = (0, import_react.useState)("newest");
	const [featuredOnly, setFeaturedOnly] = (0, import_react.useState)(false);
	const [activeLesson, setActiveLesson] = (0, import_react.useState)(() => params.watchId ? recordings.find((v) => v.id === params.watchId) || null : null);
	const [detailSession, setDetailSession] = (0, import_react.useState)(null);
	if (!currentDoctor) return null;
	if (activeLesson) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonPlayer, {
		recording: activeLesson,
		onBack: () => setActiveLesson(null),
		onSelectRecording: (nextRec) => setActiveLesson(nextRec)
	}, activeLesson.id);
	const viewCount = (v) => v.views + watched.filter((w) => w.recordingId === v.id).length;
	const published = recordings.filter((v) => v.status === "Published");
	const featured = published.filter((v) => v.featured);
	const rows = published.filter((v) => matches(q, v.title, v.description, v.speaker, v.specialty) && (specialty === "All" || v.specialty === specialty) && (!featuredOnly || v.featured)).sort((a, b) => {
		if (sort === "oldest") return a.sessionDate.localeCompare(b.sessionDate);
		if (sort === "views") return viewCount(b) - viewCount(a);
		if (sort === "duration") return b.duration - a.duration;
		return b.sessionDate.localeCompare(a.sessionDate);
	});
	const handleWatch = (v) => {
		if (!hasSessionAccess(v, registrations, currentDoctor.id)) {
			toast("Approved session registration is required to watch this recording.", "info");
			const ses = look.session[v.sessionId];
			if (ses) setDetailSession(ses);
			return;
		}
		markWatched(currentDoctor.id, v.id);
		setActiveLesson(v);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeader, {
				title: "Recorded Sessions",
				subtitle: "Enter the lecture theatre for on-demand masterclasses, case discussions and clinical pearls."
			}),
			featured.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "space-y-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "flex items-center gap-2 text-base font-extrabold text-navy",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
							name: "star",
							size: 16,
							className: "text-warning"
						}), "Featured Masterclasses"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: featuredOnly ? "primary" : "outline",
						size: "sm",
						onClick: () => setFeaturedOnly((f) => !f),
						children: featuredOnly ? "Showing Featured Only" : "Filter Featured"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid gap-4 md:grid-cols-2",
					children: featured.map((v) => {
						const seen = watched.some((w) => w.doctorId === currentDoctor.id && w.recordingId === v.id);
						const guides = materials.filter((m) => m.status === "Published" && v.sessionId && m.sessionId === v.sessionId).length;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-col gap-4 rounded-2xl border border-primary/25 bg-card p-4 shadow-card sm:flex-row sm:items-center",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative shrink-0 overflow-hidden rounded-xl",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
									src: v.thumbnail,
									alt: v.title,
									icon: "play",
									className: "h-36 w-full sm:h-32 sm:w-48"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute right-2 bottom-2 rounded-md bg-navy/85 px-1.5 py-0.5 text-[11px] font-bold text-white",
									children: fmtDuration(v.duration)
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-wrap items-center gap-1.5",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												tone: "warning",
												dot: false,
												children: "Featured"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												tone: "primary",
												dot: false,
												children: v.specialty
											}),
											seen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
												tone: "success",
												children: "Watched"
											})
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "mt-2 truncate text-base font-bold text-navy",
										children: v.title
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "truncate text-xs text-muted-foreground",
										children: [
											v.speaker,
											" · ",
											fmtDate(v.sessionDate),
											" ",
											guides ? `· ${guides} guides` : ""
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										icon: "play",
										className: "mt-3",
										onClick: () => handleWatch(v),
										children: "Watch Now"
									})
								]
							})]
						}, v.id);
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSpecialty("All"),
					"aria-pressed": specialty === "All",
					className: `rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${specialty === "All" ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`,
					children: "All Specialties"
				}), SPECIALTIES.map((sp) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => setSpecialty(specialty === sp ? "All" : sp),
					"aria-pressed": specialty === sp,
					className: `rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${specialty === sp ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground hover:bg-muted"}`,
					children: sp
				}, sp))]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-3 sm:grid-cols-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SearchInput, {
						value: q,
						onChange: setQ,
						placeholder: "Search lectures or speakers"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Filter by specialty",
						value: specialty,
						onChange: setSpecialty,
						options: [{
							value: "All",
							label: "All specialties"
						}, ...SPECIALTIES]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Select, {
						label: "Sort recordings",
						value: sort,
						onChange: setSort,
						options: [
							{
								value: "newest",
								label: "Sort: Newest first"
							},
							{
								value: "oldest",
								label: "Sort: Oldest first"
							},
							{
								value: "views",
								label: "Sort: Most viewed"
							},
							{
								value: "duration",
								label: "Sort: Longest duration"
							}
						]
					})
				]
			}) }),
			rows.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-2 xl:grid-cols-3",
				children: rows.map((v) => {
					const seen = watched.some((w) => w.doctorId === currentDoctor.id && w.recordingId === v.id);
					const unlocked = hasSessionAccess(v, registrations, currentDoctor.id);
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
						className: "group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow hover:shadow-md",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Thumb, {
									src: v.thumbnail,
									alt: v.title,
									icon: "play",
									className: "h-44 w-full"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "pointer-events-none absolute inset-0 flex items-center justify-center bg-navy/20 transition-colors group-hover:bg-navy/35",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-12 items-center justify-center rounded-full bg-card/95 text-primary shadow-md",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: unlocked ? "play" : "lock",
											size: 18
										})
									})
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute right-3 bottom-3 rounded-md bg-navy/85 px-2 py-0.5 text-xs font-bold text-white",
									children: fmtDuration(v.duration)
								}),
								v.featured && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "absolute top-3 left-3 rounded-full bg-warning px-2.5 py-0.5 text-xs font-bold text-navy",
									children: "Featured"
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-1 flex-col p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex flex-wrap items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "primary",
										dot: false,
										children: v.specialty
									}), seen ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "success",
										children: "Watched"
									}) : !unlocked ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, {
										tone: "warning",
										children: "Registrants Only"
									}) : null]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 line-clamp-2 text-base font-bold text-navy",
									children: v.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1.5 line-clamp-2 text-sm text-muted-foreground",
									children: v.description
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex items-center justify-between text-xs text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "truncate font-medium text-foreground",
										children: v.speaker
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "shrink-0",
										children: fmtDate(v.sessionDate)
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-4 flex items-center justify-between gap-3 border-t border-border pt-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "text-xs text-muted-foreground",
										children: [viewCount(v), " views"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										size: "sm",
										variant: unlocked ? "primary" : "outline",
										icon: unlocked ? "play" : "lock",
										onClick: () => handleWatch(v),
										children: unlocked ? seen ? "Watch Again" : "Watch Now" : "View Session"
									})]
								})
							]
						})]
					}, v.id);
				})
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Card, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(EmptyState, {
				icon: "playCircle",
				title: "No recordings match",
				text: "Try clearing the search or choosing another specialty.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "outline",
					onClick: () => {
						setQ("");
						setSpecialty("All");
						setFeaturedOnly(false);
					},
					children: "Reset filters"
				})
			}) }),
			detailSession && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SessionDetailModal, {
				session: detailSession,
				onClose: () => setDetailSession(null)
			})
		]
	});
}
function useOutsideClose(open, onClose) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return void 0;
		const handler = (e) => ref.current && !ref.current.contains(e.target) && onClose();
		document.addEventListener("mousedown", handler);
		return () => document.removeEventListener("mousedown", handler);
	}, [open, onClose]);
	return ref;
}
function Shell({ nav, portalLabel, profile, profileMenu, searchIndex, searchPlaceholder, bell, children, footer, variant = "admin", sidebarWidget }) {
	const { view, navigate, logout, confirm } = useApp();
	const [collapsed, setCollapsed] = (0, import_react.useState)(false);
	const [drawer, setDrawer] = (0, import_react.useState)(false);
	const [query, setQuery] = (0, import_react.useState)("");
	const [searchOpen, setSearchOpen] = (0, import_react.useState)(false);
	const [bellOpen, setBellOpen] = (0, import_react.useState)(false);
	const [profileOpen, setProfileOpen] = (0, import_react.useState)(false);
	const searchRef = useOutsideClose(searchOpen, () => setSearchOpen(false));
	const bellRef = useOutsideClose(bellOpen, () => setBellOpen(false));
	const profileRef = useOutsideClose(profileOpen, () => setProfileOpen(false));
	const isAcademy = variant === "academy";
	const results = query.trim() ? searchIndex.filter((i) => matches(query, i.label, i.sub)).slice(0, 8) : [];
	const askLogout = () => confirm({
		title: "Log out of Medielixir?",
		message: "You will return to the login page. Demo changes made in this visit stay until the page is refreshed.",
		confirmLabel: "Log out",
		onConfirm: logout
	});
	const go = (id) => {
		setDrawer(false);
		if (id === "logout") askLogout();
		else navigate(id);
	};
	const sidebar = (mobile) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
		className: `flex h-full flex-col ${isAcademy ? "border-r border-border bg-card text-foreground" : "bg-sidebar text-sidebar-foreground"}`,
		"aria-label": `${portalLabel} navigation`,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex h-16 shrink-0 items-center justify-between gap-2 border-b px-4 ${isAcademy ? "border-border" : "border-sidebar-border"}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {
					light: !isAcademy,
					compact: collapsed && !mobile
				}), mobile && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					"aria-label": "Close menu",
					onClick: () => setDrawer(false),
					className: `rounded-lg p-2 ${isAcademy ? "hover:bg-muted" : "hover:bg-sidebar-accent"}`,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { name: "x" })
				})]
			}),
			(!collapsed || mobile) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: `px-5 pt-5 pb-2 text-[11px] font-bold tracking-widest uppercase ${isAcademy ? "text-primary" : "text-sidebar-foreground/50"}`,
				children: portalLabel
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: `flex-1 space-y-1 overflow-y-auto px-3 pb-4 ${collapsed && !mobile ? "pt-4" : ""}`,
				children: nav.map((item, idx) => {
					const active = view === item.id;
					const prevGroup = idx > 0 ? nav[idx - 1]?.group : null;
					const showGroup = isAcademy && (!collapsed || mobile) && item.group && item.group !== prevGroup;
					const activeClasses = isAcademy ? "bg-primary/10 text-primary font-bold" : "bg-sidebar-primary text-sidebar-primary-foreground";
					const idleClasses = isAcademy ? "text-muted-foreground hover:bg-muted hover:text-navy" : "text-sidebar-foreground/80 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground";
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [showGroup && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 mb-1 px-3 text-[10px] font-bold tracking-wider text-muted-foreground uppercase",
						children: item.group
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => go(item.id),
						title: collapsed && !mobile ? item.label : void 0,
						"aria-current": active ? "page" : void 0,
						className: `flex min-h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary/30 ${active ? activeClasses : idleClasses} ${collapsed && !mobile ? "justify-center" : ""}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								name: item.icon,
								size: 18
							}),
							(!collapsed || mobile) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "min-w-0 flex-1 truncate",
								children: item.label
							}),
							(!collapsed || mobile) && item.badge ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full bg-emerald px-2 py-0.5 text-xs font-bold text-accent-foreground",
								children: item.badge
							}) : null
						]
					})] }, item.id);
				})
			}),
			(!collapsed || mobile) && sidebarWidget && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "shrink-0 border-t border-border p-3",
				children: sidebarWidget
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
				className: `fixed inset-y-0 left-0 z-30 hidden transition-[width] duration-200 lg:block ${collapsed ? "w-20" : "w-64"}`,
				children: sidebar(false)
			}),
			drawer && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "fixed inset-0 z-40 lg:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "absolute inset-0 bg-navy/50",
					onClick: () => setDrawer(false),
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
					className: "animate-in-up absolute inset-y-0 left-0 w-72 max-w-[85vw]",
					children: sidebar(true)
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `flex min-w-0 min-h-screen flex-col transition-[padding] duration-200 ${collapsed ? "lg:pl-20" : "lg:pl-64"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
						className: "sticky top-0 z-20 flex h-16 items-center gap-2 border-b border-border bg-card/95 px-3 backdrop-blur-sm sm:gap-3 sm:px-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": "Open menu",
								onClick: () => setDrawer(true),
								className: "rounded-lg p-2.5 text-navy hover:bg-muted lg:hidden",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: "menu",
									size: 20
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "button",
								"aria-label": collapsed ? "Expand sidebar" : "Collapse sidebar",
								onClick: () => setCollapsed(!collapsed),
								className: "hidden rounded-lg p-2.5 text-navy hover:bg-muted lg:block",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
									name: "sidebar",
									size: 20
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								ref: searchRef,
								className: "relative min-w-0 flex-1 sm:max-w-md",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
										name: "search",
										size: 16,
										className: "pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "search",
										"aria-label": searchPlaceholder,
										placeholder: searchPlaceholder,
										value: query,
										onChange: (e) => {
											setQuery(e.target.value);
											setSearchOpen(true);
										},
										onFocus: () => setSearchOpen(true),
										className: "h-10 w-full rounded-lg border border-border bg-background pr-3 pl-9 text-sm placeholder:text-muted-foreground focus:border-primary focus:outline-hidden focus:ring-3 focus:ring-primary/15"
									}),
									searchOpen && query.trim() && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute top-12 right-0 left-0 z-30 overflow-hidden rounded-xl border border-border bg-card shadow-card",
										children: results.length ? results.map((r, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												navigate(r.view, r.params || {});
												setQuery("");
												setSearchOpen(false);
											},
											className: "flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm hover:bg-muted",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "min-w-0 truncate font-medium text-foreground",
												children: r.label
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "shrink-0 text-xs text-muted-foreground",
												children: r.sub
											})]
										}, i)) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "px-4 py-3 text-sm text-muted-foreground",
											children: [
												"No results for “",
												query,
												"”."
											]
										})
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "ml-auto flex items-center gap-1 sm:gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: bellRef,
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-label": `Notifications${bell.count ? `, ${bell.count} new` : ""}`,
										onClick: () => setBellOpen(!bellOpen),
										className: "relative rounded-lg p-2.5 text-navy hover:bg-muted",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
											name: "bell",
											size: 20
										}), bell.count > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "absolute top-1 right-1 flex min-w-4.5 items-center justify-center rounded-full bg-destructive px-1 text-[10px] font-bold text-destructive-foreground",
											children: bell.count
										})]
									}), bellOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute right-0 z-30 mt-2 w-80 max-w-[calc(100vw-1.5rem)] overflow-hidden rounded-xl border border-border bg-card shadow-card",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "border-b border-border px-4 py-3 text-sm font-bold text-navy",
												children: bell.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "max-h-72 overflow-y-auto",
												children: bell.items.length ? bell.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
													type: "button",
													onClick: () => {
														setBellOpen(false);
														item.onClick();
													},
													className: "block w-full border-b border-border px-4 py-3 text-left last:border-0 hover:bg-muted",
													children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block truncate text-sm font-semibold text-foreground",
														children: item.title
													}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
														className: "block truncate text-xs text-muted-foreground",
														children: item.sub
													})]
												}, i)) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "px-4 py-6 text-center text-sm text-muted-foreground",
													children: "You're all caught up."
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => {
													setBellOpen(false);
													bell.footer.onClick();
												},
												className: "block w-full border-t border-border px-4 py-3 text-center text-sm font-semibold text-primary hover:bg-muted",
												children: bell.footer.label
											})
										]
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									ref: profileRef,
									className: "relative",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										"aria-label": "Account menu",
										onClick: () => setProfileOpen(!profileOpen),
										className: "flex items-center gap-2 rounded-lg p-1.5 hover:bg-muted",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Avatar, {
												name: profile.name,
												src: profile.image,
												size: "sm"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
												className: "hidden min-w-0 text-left md:block",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block max-w-36 truncate text-sm font-bold text-navy",
													children: profile.name
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "block max-w-36 truncate text-xs text-muted-foreground",
													children: profile.sub
												})]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: "chevronDown",
												size: 16,
												className: "hidden text-muted-foreground md:block"
											})
										]
									}), profileOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "absolute right-0 z-30 mt-2 w-56 overflow-hidden rounded-xl border border-border bg-card py-1 shadow-card",
										children: [profileMenu.map((m) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setProfileOpen(false);
												navigate(m.view);
											},
											className: "flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm font-medium text-foreground hover:bg-muted",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: m.icon,
												size: 16,
												className: "text-muted-foreground"
											}), m.label]
										}, m.label)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											type: "button",
											onClick: () => {
												setProfileOpen(false);
												askLogout();
											},
											className: "flex w-full items-center gap-3 border-t border-border px-4 py-2.5 text-left text-sm font-medium text-destructive hover:bg-destructive/5",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
												name: "logout",
												size: 16
											}), "Logout"]
										})]
									})]
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
						className: "mx-auto w-full min-w-0 max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:py-8",
						children
					}),
					footer
				]
			})
		]
	});
}
var ADMIN_NAV = [
	{
		id: "dashboard",
		label: "Dashboard",
		icon: "grid"
	},
	{
		id: "sessions",
		label: "Live Sessions",
		icon: "video"
	},
	{
		id: "meet",
		label: "Google Meet (Demo)",
		icon: "link"
	},
	{
		id: "calendar",
		label: "Session Calendar",
		icon: "calendar"
	},
	{
		id: "doctors",
		label: "Doctor Management",
		icon: "users"
	},
	{
		id: "registrations",
		label: "Registrations",
		icon: "clipboard"
	},
	{
		id: "attendance",
		label: "Attendance Management",
		icon: "checkCircle"
	},
	{
		id: "recordings",
		label: "Recorded Sessions",
		icon: "playCircle"
	},
	{
		id: "materials",
		label: "Learning Materials",
		icon: "book"
	},
	{
		id: "educators",
		label: "Educator Management",
		icon: "award"
	},
	{
		id: "notifications",
		label: "Notifications",
		icon: "bell"
	},
	{
		id: "reports",
		label: "Reports & Analytics",
		icon: "chart"
	},
	{
		id: "content",
		label: "Website / Content",
		icon: "globe"
	},
	{
		id: "settings",
		label: "Settings",
		icon: "settings"
	},
	{
		id: "logout",
		label: "Logout",
		icon: "logout"
	}
];
var ADMIN_VIEWS = {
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
	settings: Settings
};
var DOCTOR_NAV = [
	{
		id: "dashboard",
		label: "Dashboard",
		icon: "grid",
		group: "Learn"
	},
	{
		id: "explore",
		label: "Explore Sessions",
		icon: "compass",
		group: "Learn"
	},
	{
		id: "registrations",
		label: "My Registrations",
		icon: "clipboard",
		group: "Classroom"
	},
	{
		id: "live",
		label: "Live Classes",
		icon: "video",
		group: "Classroom"
	},
	{
		id: "recordings",
		label: "Recorded Sessions",
		icon: "playCircle",
		group: "Library"
	},
	{
		id: "materials",
		label: "Learning Materials",
		icon: "book",
		group: "Library"
	},
	{
		id: "notifications",
		label: "Notifications",
		icon: "bell",
		group: "Account"
	},
	{
		id: "profile",
		label: "My Profile",
		icon: "user",
		group: "Account"
	},
	{
		id: "logout",
		label: "Logout",
		icon: "logout",
		group: "Account"
	}
];
var DOCTOR_VIEWS = {
	dashboard: DoctorDashboard,
	explore: ExploreSessions,
	registrations: MyRegistrations,
	live: LiveClasses,
	recordings: RecordedSessions,
	materials: DoctorMaterials,
	notifications: DoctorNotifications,
	profile: DoctorProfilePage
};
function AdminArea() {
	const { view, params, navigate, registrations, doctors, sessions, settings } = useApp();
	const View = ADMIN_VIEWS[view] || Overview;
	const pending = registrations.filter((r) => r.status === "Pending");
	const searchIndex = [...sessions.map((s) => ({
		label: s.title,
		sub: "Session",
		view: "sessions"
	})), ...doctors.map((d) => ({
		label: d.name,
		sub: "Doctor",
		view: "doctors",
		params: { doctorId: d.id }
	}))];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		variant: "admin",
		nav: ADMIN_NAV.map((n) => n.id === "registrations" ? {
			...n,
			badge: pending.length
		} : n),
		portalLabel: "Admin Panel",
		profile: {
			name: settings.adminName,
			sub: settings.adminRole
		},
		profileMenu: [
			{
				label: "Dashboard",
				icon: "grid",
				view: "dashboard"
			},
			{
				label: "Reports & Analytics",
				icon: "chart",
				view: "reports"
			},
			{
				label: "Settings",
				icon: "settings",
				view: "settings"
			}
		],
		searchIndex,
		searchPlaceholder: "Search sessions and doctors",
		bell: {
			count: pending.length,
			title: "Pending registrations",
			items: pending.slice(0, 6).map((r) => ({
				title: doctors.find((d) => d.id === r.doctorId)?.name || "Doctor",
				sub: sessions.find((s) => s.id === r.sessionId)?.title || "",
				onClick: () => navigate("registrations")
			})),
			footer: {
				label: "Review registrations",
				onClick: () => navigate("registrations")
			}
		},
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(View, {}, `${view}${JSON.stringify(params)}`)
	});
}
function DoctorArea() {
	const { currentDoctor, view, params, navigate, sessions, recordings, materials, registrations, attendance, watched, downloads, notifications, content, markNotificationRead } = useApp();
	const View = DOCTOR_VIEWS[view] || DoctorDashboard;
	const visibleNotifs = notifications.filter((n) => notificationVisibleTo(n, currentDoctor, registrations)).sort((a, b) => b.date.localeCompare(a.date));
	const unreadNotifs = visibleNotifs.filter((n) => !n.readBy.includes(currentDoctor?.id));
	const stats = currentDoctor ? doctorLearningStats(currentDoctor.id, {
		sessions,
		registrations,
		attendance,
		recordings,
		watched,
		downloads
	}) : {
		hoursLearned: 0,
		attended: [],
		myWatched: []
	};
	const searchIndex = [
		...sessions.filter((s) => s.status !== "Draft").map((s) => ({
			label: s.title,
			sub: `Course · ${s.specialty}`,
			view: "explore",
			params: { q: s.title }
		})),
		...recordings.filter((r) => r.status === "Published").map((r) => ({
			label: r.title,
			sub: `Lecture · ${r.specialty}`,
			view: "recordings",
			params: { watchId: r.id }
		})),
		...materials.filter((m) => m.status === "Published").map((m) => ({
			label: m.title,
			sub: m.category,
			view: "materials"
		}))
	];
	const sidebarWidget = /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
		type: "button",
		onClick: () => navigate("profile"),
		className: "flex w-full items-center gap-3 rounded-2xl border border-border bg-background/80 p-3 text-left transition-colors hover:border-primary/40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProgressRing, {
			value: stats.hoursLearned,
			max: 10,
			size: 46,
			stroke: 4,
			centerText: `${stats.hoursLearned}h`
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "min-w-0 flex-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-extrabold text-navy",
				children: "CME Goal"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "truncate text-[11px] text-muted-foreground",
				children: [
					stats.hoursLearned,
					" / 10 hrs · ",
					stats.attended.length,
					" attended"
				]
			})]
		})]
	});
	const footer = /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border bg-card/80 px-4 py-4 text-xs text-muted-foreground sm:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: content.footer }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
				content.contactAddress,
				" · ",
				content.contactEmail,
				" · ",
				content.contactPhone
			] })]
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		variant: "academy",
		nav: DOCTOR_NAV.map((n) => n.id === "notifications" ? {
			...n,
			badge: unreadNotifs.length
		} : n),
		portalLabel: "Medical Academy",
		sidebarWidget,
		profile: {
			name: currentDoctor?.name || "Doctor",
			sub: currentDoctor?.specialization || "Member",
			image: currentDoctor?.avatar
		},
		profileMenu: [
			{
				label: "Dashboard",
				icon: "grid",
				view: "dashboard"
			},
			{
				label: "My Registrations",
				icon: "clipboard",
				view: "registrations"
			},
			{
				label: "My Profile",
				icon: "user",
				view: "profile"
			}
		],
		searchIndex,
		searchPlaceholder: "Search courses, lectures or clinical guides",
		bell: {
			count: unreadNotifs.length,
			title: "Notifications",
			items: visibleNotifs.slice(0, 6).map((n) => ({
				title: n.title,
				sub: `${n.type} · ${fmtDate(n.date)}`,
				onClick: () => {
					if (currentDoctor && !n.readBy.includes(currentDoctor.id)) markNotificationRead(n.id, currentDoctor.id);
					navigate("notifications");
				}
			})),
			footer: {
				label: "View all notifications",
				onClick: () => navigate("notifications")
			}
		},
		footer,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(View, {}, `${view}${JSON.stringify(params)}`)
	});
}
function Root() {
	const { user, toasts, dismissToast, confirmState, setConfirmState } = useApp();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		!user ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Login, {}) : user.role === "admin" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AdminArea, {}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DoctorArea, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ConfirmDialog, {
			state: confirmState,
			onClose: () => setConfirmState(null)
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toasts, {
			toasts,
			onDismiss: dismissToast
		})
	] });
}
function App() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {}) });
}
function Index() {
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setReady(true), []);
	if (!ready) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "size-10 animate-spin rounded-full border-4 border-border border-t-primary",
			role: "status",
			"aria-label": "Loading Medielixir"
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(App, {});
}
//#endregion
export { Index as component };
