import { dayOffset, pad } from "../utils/helpers.js";
import { IMG } from "./media.js";

const S = (id, title, specialty, description, educatorId, speaker, speakerDesignation, speakerImage, offset, startTime, endTime, maxParticipants, thumbnail, meetUrl, status, featured = false) => {
  const [a, b] = startTime.split(":").map(Number);
  const [c, d] = endTime.split(":").map(Number);
  return {
    id, title, specialty, description, educatorId, speaker, speakerDesignation, speakerImage,
    date: dayOffset(offset), startTime, endTime, duration: c * 60 + d - (a * 60 + b), maxParticipants,
    thumbnail, meetUrl, registrationDeadline: dayOffset(offset - 1), status, featured,
  };
};

// The "Live" demo session is placed around the current time so the Live Classes page has content.
const liveWindow = () => {
  const now = new Date();
  const mins = Math.min(Math.max(now.getHours() * 60 + now.getMinutes() - 20, 0), 22 * 60 + 30);
  const fmt = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
  return [fmt(mins), fmt(mins + 75)];
};

export const buildSessions = () => {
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
    S("s10", "Emergency Radiology: Chest CT Pitfalls", "Radiology", "Common misses on emergency chest CT and a structured reporting approach.", "", "Dr. Nikhil Banerjee", "Consultant Radiologist", "", 21, "18:30", "19:30", 90, IMG.microscope, "", "Draft"),
  ];
};
