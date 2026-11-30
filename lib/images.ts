/**
 * PLACEHOLDER stock photography (Unsplash licence). Replace these files in /public/images
 * with real photographs of the hospital premises, equipment and team before launch.
 */
export const IMG = {
  doctor: "/images/doctor.jpg",
  consult: "/images/consult.jpg",
  radiology: "/images/radiology-review.jpg",
  ward: "/images/ward.jpg",
  reception: "/images/reception.jpg",
  theatre: "/images/operation-theatre.jpg",
  surgical: "/images/surgical-team.jpg",
  medicines: "/images/medicines.jpg",
  care: "/images/care.jpg",
  xray: "/images/xray.jpg",
  doctorOutdoor: "/images/doctor-outdoor.jpg",
  doctorPhone: "/images/doctor-phone.jpg",
} as const;

export const blogImage = (category: string) =>
  ({
    Diabetes: IMG.medicines,
    Cardiology: IMG.doctorPhone,
    Neurology: IMG.radiology,
    Nephrology: IMG.surgical,
    Orthopaedics: IMG.xray,
    "General Medicine": IMG.consult,
  })[category] ?? IMG.consult;
