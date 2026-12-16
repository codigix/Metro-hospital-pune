export type Doctor = {
  name: string;
  /** department label exactly as in the directory */
  deptLabel: string;
  /** department page slug, if the department has a page */
  dept?: string;
  /** qualification as shown in the directory */
  qualification: string;
};

// Directory entries copied verbatim from the content PDF (Page 5 – Our Doctors).
export const DOCTORS: Doctor[] = [
  { name: "Dr. Madhuri Shingade", deptLabel: "Medicine", dept: "general-medicine", qualification: "MBBS, MD Medicine" },
  { name: "Dr. Chaitanya Dhotre", deptLabel: "Radiology", qualification: "MBBS, DMRD" },
  { name: "Dr. Gautam Jugal", deptLabel: "Cardiology", dept: "cardiology", qualification: "DM Cardiology" },
  { name: "Dr. Akash Thube", deptLabel: "Gynaecology", dept: "gynaecology", qualification: "MBBS, MS Gynaecology" },
  { name: "Dr. Upendra Kundalikar", deptLabel: "Urology", dept: "urology", qualification: "MS, MCh Urosurgery" },
  { name: "Dr. Raman Gaikwad", deptLabel: "Infectious Diseases", qualification: "MD Medicine" },
  { name: "Dr. Kanchan Ingle", deptLabel: "Surgery", dept: "general-surgery", qualification: "MBBS, MS Surgery" },
  { name: "Dr. Ravi Kumar Bhaskar", deptLabel: "Surgery", dept: "general-surgery", qualification: "MBBS, DNB Surgery" },
  { name: "Dr. Sandeep Borse", deptLabel: "Neurology", dept: "neurology", qualification: "DM Neurology" },
  { name: "Dr. Pavan Wakhare", deptLabel: "Nephrology", dept: "nephrology", qualification: "DM Nephrology" },
  { name: "Bhagyashree Chabukawar", deptLabel: "Physiotherapy", dept: "physiotherapy", qualification: "BPT" },
];

export const initials = (name: string) =>
  name.replace(/^Dr\.?\s*/i, "").split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();
