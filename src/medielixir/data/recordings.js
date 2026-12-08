import { dayOffset } from "../utils/helpers.js";
import { IMG, SAMPLE_VIDEO } from "./media.js";

const V = (id, title, description, specialty, speaker, offset, thumbnail, duration, sessionId, access, status, featured, views) => ({
  id, title, description, specialty, speaker, sessionDate: dayOffset(offset), thumbnail, videoUrl: SAMPLE_VIDEO, duration, sessionId, access, status, featured, views,
});

export const buildRecordings = () => [
  V("v1", "Paediatric Sepsis: The First Hour Bundle", "Full recording of the live class with PICU case discussions and Q&A.", "Pediatrics", "Dr. Neha Joshi", -6, IMG.care, 88, "s6", "All Doctors", "Published", true, 214),
  V("v2", "Heart Failure with Preserved Ejection Fraction", "Diagnostic algorithms and the four pillars of therapy in HFpEF.", "Cardiology", "Dr. Rajesh Kulkarni", -15, IMG.tech, 74, "s7", "All Doctors", "Published", true, 342),
  V("v3", "Thyroid Nodules: From Ultrasound to Decision", "TI-RADS scoring and FNAC indications with imaging examples.", "Endocrinology", "Dr. Lakshmi Menon", -27, IMG.scan, 59, "s8", "Approved Registrants Only", "Published", false, 127),
  V("v4", "ECG Masterclass: Recognising STEMI Mimics", "Twelve ECGs every physician should not miss, explained step by step.", "Cardiology", "Dr. Rajesh Kulkarni", -41, IMG.stetho, 52, "", "All Doctors", "Published", false, 418),
  V("v5", "Epilepsy: Choosing the First Anti-Seizure Medication", "A practical guide to drug selection by seizure type and patient profile.", "Neurology", "Dr. Sunita Venkataraman", -55, IMG.brain, 46, "", "All Doctors", "Published", false, 189),
  V("v6", "Breast Cancer Screening in Indian Practice", "Screening intervals, imaging choice and risk-based pathways.", "Oncology", "Dr. Amitabh Ghosh", -68, IMG.research, 63, "", "All Doctors", "Published", false, 156),
  V("v7", "Upper GI Bleed: Emergency Endoscopy Decisions", "Risk scores, timing of endoscopy and haemostasis techniques.", "Gastroenterology", "Dr. Imran Qureshi", -80, IMG.surgery, 57, "", "All Doctors", "Published", false, 98),
  V("v8", "Knee Osteoarthritis: Non-Surgical Management", "Draft recording awaiting final review before release.", "Orthopedics", "Dr. Arjun Reddy", -12, IMG.ward, 41, "", "All Doctors", "Draft", false, 0),
];

const W = (n, doctorId, recordingId, offset) => ({ id: `w${n}`, doctorId, recordingId, date: dayOffset(offset) });
export const buildWatched = () => [
  W(1, "d1", "v2", -10), W(2, "d1", "v4", -30), W(3, "d2", "v5", -20), W(4, "d7", "v3", -18), W(5, "d12", "v1", -3), W(6, "d8", "v4", -25), W(7, "d3", "v1", -4),
];
