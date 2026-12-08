import { dayOffset } from "../utils/helpers.js";
import { IMG } from "./media.js";

const D = (id, name, email, phone, regNo, specialization, city, offset, status, hospital, qualification, avatar = "") => ({
  id, name, email, phone, regNo, specialization, city, registrationDate: dayOffset(offset), status, hospital, qualification, avatar,
});

export const buildDoctors = () => [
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
  D("d12", "Dr. Harpreet Kaur Gill", "harpreet.gill@pgicare.in", "+91 98140 63358", "PMC/2018/31770", "General Medicine", "Chandigarh", -9, "Active", "PGIMER", "MD (General Medicine)"),
];
