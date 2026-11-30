export type Doctor = {
  name: string;
  dept: string; // department slug
  deptLabel: string;
  qualification: string;
};

// Draft inventory from the previous directory.
// TODO(verify): spelling, titles, qualifications, registration numbers, current affiliation, timings and consent.
export const DOCTORS: Doctor[] = [
  { name: "Dr. Madhuri Shingade", dept: "general-medicine", deptLabel: "Medicine", qualification: "MBBS, MD Medicine" },
  { name: "Dr. Vishal Mantode", dept: "paediatrics", deptLabel: "Paediatrics", qualification: "MBBS, DCH" },
  { name: "Dr. Chaitanya Dhotre", dept: "diagnostics", deptLabel: "Radiology", qualification: "MBBS, DMRD" },
  { name: "Dr. Gautam Jugal", dept: "cardiology", deptLabel: "Cardiology", qualification: "DM Cardiology" },
  { name: "Dr. D. Kshirsagar", dept: "orthopaedics", deptLabel: "Orthopaedics", qualification: "MBBS, MS Orthopaedics" },
  { name: "Dr. Saurabh Gaikwad", dept: "orthopaedics", deptLabel: "Orthopaedics", qualification: "MBBS, MS Orthopaedics" },
  { name: "Dr. Neeta Nikalje", dept: "gynaecology", deptLabel: "Gynaecology", qualification: "MBBS, MS Gynaecology" },
  { name: "Dr. Akash Thube", dept: "gynaecology", deptLabel: "Gynaecology", qualification: "MBBS, MS Gynaecology" },
  { name: "Dr. Upendra Kundalikar", dept: "urology", deptLabel: "Urology", qualification: "MS, MCh Urosurgery" },
  { name: "Dr. Rahul Patil", dept: "urology", deptLabel: "Urology", qualification: "MS, MCh Urosurgery" },
  { name: "Dr. Raman Gaikwad", dept: "infectious-diseases", deptLabel: "Infectious Diseases", qualification: "MD Medicine" },
  { name: "Dr. Piyush Chaudhari", dept: "infectious-diseases", deptLabel: "Infectious Diseases", qualification: "MD Medicine" },
  { name: "Dr. Kanchan Ingle", dept: "general-surgery", deptLabel: "Surgery", qualification: "MBBS, MS Surgery" },
  { name: "Dr. Vinayak Kshirsagar", dept: "general-surgery", deptLabel: "Surgery", qualification: "MBBS, MS Surgery" },
  { name: "Dr. Ravi Kumar Bhaskar", dept: "general-surgery", deptLabel: "Surgery", qualification: "MBBS, DNB Surgery" },
  { name: "Dr. Sandeep Borse", dept: "neurology", deptLabel: "Neurology", qualification: "DM Neurology" },
  { name: "Dr. Pavan Wakhare", dept: "nephrology", deptLabel: "Nephrology", qualification: "DM Nephrology" },
  { name: "Bhagyashree Chabukawar", dept: "physiotherapy", deptLabel: "Physiotherapy", qualification: "BPT" },
];

export const initials = (name: string) =>
  name
    .replace(/^Dr\.?\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0])
    .join("")
    .toUpperCase();
