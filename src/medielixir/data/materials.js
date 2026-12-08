import { dayOffset } from "../utils/helpers.js";
import { SAMPLE_PDF } from "./media.js";

const M = (n, title, description, category, fileType, sessionId, offset, access, status, downloads) => ({
  id: `m${n}`, title, description, category, fileType, fileName: "", fileUrl: "", externalUrl: SAMPLE_PDF, sessionId, publishDate: dayOffset(offset), access, status, downloads,
});

export const buildMaterials = () => [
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
  M(15, "Chest CT Reporting Template", "Structured template for emergency chest CT reports.", "Other Resource", "DOC", "s10", -1, "All Doctors", "Draft", 0),
];

const X = (n, doctorId, materialId, offset) => ({ id: `x${n}`, doctorId, materialId, date: dayOffset(offset) });
export const buildDownloads = () => [
  X(1, "d1", "m10", -12), X(2, "d1", "m13", -28), X(3, "d1", "m8", -5), X(4, "d2", "m3", -3), X(5, "d7", "m12", -20), X(6, "d12", "m8", -6), X(7, "d8", "m14", -15),
];
