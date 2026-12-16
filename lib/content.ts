/**
 * All page copy below is taken verbatim from the approved content PDF. Do not reword.
 */
export type Faq = { q: string; a: string };

export const DISCLAIMER =
  "The information on this website is provided for general educational and informational purposes. It is not intended to replace consultation, examination, diagnosis or treatment by a qualified healthcare professional. Medical decisions should be made after considering an individual's symptoms, medical history, examination findings and appropriate investigations. Do not delay seeking medical care because of information read on this website. In an emergency, seek urgent medical assistance.";

export const FORM_NOTICE =
  "This form is for general enquiries and appointment-related requests. It is not monitored as an emergency service. If you are experiencing a medical emergency, contact local emergency services or attend the nearest emergency department.";

/* ---------------- HOME ---------------- */
export const HOME = {
  title: "Metro Multi Speciality Hospital | Medical Services in Rahatani, PCMC",
  description:
    "Find information about medical specialties, doctors, diagnostic services and patient facilities at Metro Multi Speciality Hospital, Rahatani, Pimpri-Chinchwad.",
  h1: "Healthcare Services Across Multiple Medical Specialties",
  hero: [
    "Metro Multi Speciality Hospital is located in Rahatani, Pimpri-Chinchwad, Maharashtra. The hospital provides medical consultations, inpatient care, diagnostic services and departments across multiple medical and surgical specialties.",
  ],
  introH: "Introduction to the hospital",
  intro:
    "Healthcare needs can vary from routine medical assessment to the evaluation and management of long-term health conditions. A multispeciality hospital brings different clinical disciplines and diagnostic services within one institutional setting. At Metro Multi Speciality Hospital, the departments include Diabetology, General Medicine, Cardiology, Neurology, Nephrology, Orthopaedics, Gynaecology, General Surgery and other specialties.",
  otherH: "Other listed specialties",
  other:
    "The hospital also offers care in Pulmonology, Urology, Spine Surgery, Physiotherapy, Plastic Surgery, Infectious Diseases and Paediatrics.",
  diagnosticH: "Diagnostic services",
  diagnostic:
    "Diagnostic services at the hospital include X-ray, sonography/ultrasonography, ECG, 2D Echo, Treadmill Test (TMT), pathology and blood investigations. Diagnostic tests are selected by the treating clinician based on symptoms, examination findings and the clinical question being investigated.",
  facilitiesH: "Hospital facilities",
  facilities:
    "The hospital provides inpatient accommodation, ICU facilities, emergency services, ambulance, pharmacy, pathology, physiotherapy and other support services for patients and their families.",
  patientH: "Patient information",
  healthH: "Health education",
  health:
    "The hospital's health education section will contain articles about common health conditions, symptoms, risk factors, investigations and general treatment approaches. Articles should be medically reviewed, dated and supported by reliable references. They are intended for general information and do not replace consultation with a qualified healthcare professional.",
  faq: [
    { q: "Where is Metro Multi Speciality Hospital located?", a: "The hospital is located at Godambe Chowk, Rahatani, Pimpri-Chinchwad, Maharashtra." },
    { q: "Which medical departments are listed?", a: "The hospital has departments including Diabetology, General Medicine, Cardiology, Neurology, Nephrology, Orthopaedics, Gynaecology, General Surgery and other specialties." },
    { q: "How can I find doctor consultation timings?", a: "Add a verified doctor directory with department-wise consultation days and timings. Patients should confirm schedules with reception before visiting." },
    { q: "Does the hospital provide emergency services?", a: "Yes, the hospital provides emergency services. Please see the Emergency and Critical Care page for details." },
  ] as Faq[],
};

/* ---------------- ABOUT ---------------- */
export const ABOUT = {
  title: "About Metro Multi Speciality Hospital | Rahatani, Pimpri-Chinchwad",
  description:
    "Learn about Metro Multi Speciality Hospital, its medical departments, infrastructure and patient services in Rahatani, PCMC.",
  h1: "About Metro Multi Speciality Hospital",
  paras: [
    "Metro Multi Speciality Hospital is a healthcare institution located in Rahatani, Pimpri-Chinchwad, Maharashtra. The hospital provides services across medical and surgical specialties, diagnostic investigations and inpatient care. Its listed specialties include Diabetology, General Medicine, Cardiology, Neurology, Nephrology, Orthopaedics, Gynaecology and General Surgery, alongside other departments.",
    "We are committed to giving patients and families clear, caring and reliable healthcare. Our experienced medical teams, modern facilities and well-organised departments work together so that every patient can find the right specialist and the right care in one place.",
  ],
  approachH: "Our approach to patient care",
  approach: [
    { t: "Understanding the patient's concern", d: "A clinical consultation generally begins with a discussion of the patient's symptoms, medical history, current medicines, previous investigations and relevant health concerns." },
    { t: "Clinical assessment", d: "The treating clinician performs an appropriate assessment and decides whether further investigations, monitoring, treatment or specialist input may be required." },
    { t: "Specialist involvement", d: "Where a condition requires specialist evaluation, the patient may be directed to the relevant medical or surgical department, subject to availability." },
    { t: "Diagnostic support", d: "Investigations are recommended when they are clinically appropriate. A test result should be interpreted in the context of the patient's history and examination." },
    { t: "Treatment discussion", d: "The clinician discusses relevant treatment options, expected benefits, possible risks, alternatives and follow-up requirements with the patient." },
    { t: "Continuity and follow-up", d: "Some conditions require ongoing review, medication adjustment, repeat investigations or coordination between specialties. Follow-up plans depend on the patient's clinical condition." },
  ],
  specialtiesH: "Medical specialties",
  specialties:
    "The hospital's listed specialties cover several areas of adult and child healthcare. Each specialty has a distinct role. The Services section should provide a separate page for every department that is currently operational, with clear descriptions of the conditions evaluated and the scope of services.",
  infraH: "Hospital infrastructure",
  infra:
    "The hospital is equipped with comfortable patient rooms and wards, an intensive care unit, operation theatre facilities, patient monitoring equipment, diagnostic equipment and round-the-clock support services to care for patients through every stage of treatment.",
  faq: [
    { q: "What type of hospital is Metro Multi Speciality Hospital?", a: "It is a multispeciality hospital with medical, surgical and diagnostic services." },
    { q: "Where is the hospital situated?", a: "The hospital is situated in Rahatani, Pimpri-Chinchwad, Maharashtra." },
    { q: "Can patients consult different specialists at the hospital?", a: "The doctor directory lists doctors across several specialties. Patients should contact reception to confirm the current availability of the relevant doctor and department." },
  ] as Faq[],
};

/* ---------------- SERVICES ---------------- */
export const SERVICES = {
  title: "Medical Departments and Services | Metro Multi Speciality Hospital",
  description:
    "Explore medical and surgical specialties at Metro Multi Speciality Hospital, Rahatani, Pimpri-Chinchwad. Confirm department availability and consultation details with the hospital.",
  h1: "Medical Departments and Services",
  introH: "Introduction",
  intro:
    "Medical conditions can affect different organs and systems of the body. The Services section introduces the hospital's listed medical and surgical departments and explains the type of health concerns that may be assessed by each specialty. A department page is an educational guide and should not be used as a substitute for diagnosis.",
};

/* ---------------- DIAGNOSTICS (Services page: Diagnostic and supportive services) ---------------- */
export const DIAGNOSTICS = {
  h1: "Diagnostic and supportive services",
  items: [
    { t: "X-ray", d: "X-ray imaging uses a small amount of ionising radiation to create images of selected body structures. The clinician recommends it when it is relevant to the clinical question. Pregnancy status should be communicated to the healthcare team when relevant." },
    { t: "Ultrasonography / Sonography", d: "Ultrasound uses sound waves to produce images of internal structures. The type of scan and preparation depend on the body area and clinical indication." },
    { t: "ECG", d: "An electrocardiogram records the electrical activity of the heart. It may help assess heart rhythm and other cardiac findings, but results need clinical interpretation." },
    { t: "2D Echocardiography", d: "An echocardiogram uses ultrasound to assess the heart's structure and function. A clinician decides whether it is indicated based on symptoms and clinical assessment." },
    { t: "Treadmill Test", d: "An exercise stress test monitors selected cardiac parameters during controlled physical activity. It is not suitable for every patient and should be performed only when clinically advised." },
    { t: "Pathology and blood investigations", d: "Laboratory tests can provide information about blood counts, glucose, kidney function, lipids and other parameters. The appropriate tests depend on the patient's symptoms and clinical question." },
  ],
};

/* ---------------- DOCTORS ---------------- */
export const DOCTORS_PAGE = {
  title: "Our Doctors | Metro Multi Speciality Hospital, Rahatani",
  description:
    "View the hospital's medical specialists, verified qualifications, departments and consultation information.",
  h1: "Our Doctors",
  introH: "Introduction",
  intro:
    "Meet the doctors of Metro Multi Speciality Hospital across our medical and surgical departments. Find the right specialist for your healthcare needs and contact the hospital to arrange a consultation.",
};

/* ---------------- BLOG ---------------- */
export const BLOG = {
  title: "Health Articles and Medical Information | Metro Multi Speciality Hospital",
  description:
    "Read educational articles about diabetes, heart health, kidney conditions, neurological health, women's health and other medical topics.",
  h1: "Health Education and Medical Information",
  paras: [
    "Health information can help people understand symptoms, risk factors, investigations and treatment discussions. The Metro Multi Speciality Hospital health education section is intended to provide general information across the medical specialties represented at the hospital.",
    "Articles should be written in accessible language, checked by a suitably qualified medical reviewer and updated when clinical guidance changes. Readers should be reminded that an article cannot assess an individual's medical history or replace professional consultation.",
  ],
  categoriesH: "Recommended blog categories and initial topics",
  categories: [
    { c: "Diabetes", dept: "diabetology", t: "Understanding Type 1 and Type 2 Diabetes; What Does HbA1c Tell You?; Diabetic Foot Care; Diabetes and Kidney Health; Recognising Low Blood Glucose" },
    { c: "Cardiology", dept: "cardiology", t: "Understanding Blood Pressure; When Does Chest Discomfort Need Emergency Attention?; What Is an ECG?" },
    { c: "Neurology", dept: "neurology", t: "Recognising Stroke Warning Signs; Understanding Migraine; What Happens During a Seizure Assessment?" },
    { c: "Nephrology", dept: "nephrology", t: "What Do Kidney Function Tests Measure?; Understanding Urine Albumin Testing" },
    { c: "General Medicine", dept: "general-medicine", t: "When Should a Fever Be Medically Evaluated?; Understanding Thyroid Function Tests" },
    { c: "Gynaecology", dept: "gynaecology", t: "Understanding PCOS; Menstrual Changes That May Need Evaluation; Health Considerations During Menopause" },
    { c: "Orthopaedics", dept: "orthopaedics", t: "Common Causes of Knee Pain; Understanding Osteoarthritis; When Does Back Pain Need Assessment?" },
    { c: "ENT", dept: "ent", t: "Common Causes of Hearing Difficulty; Understanding Sinus Symptoms" },
    { c: "Pulmonology", dept: "pulmonology", t: "Understanding Asthma; Persistent Cough: Possible Causes and Evaluation" },
    { c: "Paediatrics", dept: "paediatrics", t: "Childhood Fever: General Guidance; Growth and Development Checks" },
  ],
  clusterH: "Suggested diabetes blog cluster",
  cluster:
    "To support the detailed diabetology page, build a connected group of educational articles. Each article should link back to the main Diabetology page and to other relevant educational resources without using repetitive keyword anchors.",
};

/* ---------------- CONTACT ---------------- */
export const CONTACT = {
  title: "Contact Metro Multi Speciality Hospital | Rahatani, PCMC",
  description:
    "Find the verified address, directions and contact information for Metro Multi Speciality Hospital, Godambe Chowk, Rahatani, Pimpri-Chinchwad.",
  h1: "Contact Metro Multi Speciality Hospital",
  intro:
    "For information about medical departments, doctor availability, consultation schedules, diagnostic services and hospital facilities, contact the hospital using the official contact details listed below. Please confirm department timings before travelling.",
  addressH: "Hospital address",
  address:
    "2nd Floor, GK Dwarka Sai Commercial Building, Godambe Chowk, Rahatani, Pimpri-Chinchwad, Maharashtra – 411017.",
  infoH: "Contact information",
  rows: ["Reception / appointment phone", "Emergency contact", "Official email", "OPD hours", "Emergency service availability", "Pharmacy hours", "Diagnostic service hours", "Google Maps link"],
  formH: "Contact / enquiry form",
  directionsH: "Directions and accessibility",
  directions:
    "Embed the verified Google Maps location. Add practical information about the nearest recognised landmark, building entrance, floor, parking and accessibility only after confirming these details with hospital management.",
};

/* ---------------- FACILITIES ---------------- */
export const FACILITIES = {
  title: "Hospital Facilities | Metro Multi Speciality Hospital, Rahatani",
  description:
    "Read about verified patient accommodation, ICU, emergency, diagnostic and support facilities at Metro Multi Speciality Hospital.",
  h1: "Hospital facilities",
  intro:
    "The hospital offers the facilities below to give patients and attendants a comfortable experience during a visit or admission.",
  items: [
    { t: "Inpatient accommodation", d: "Deluxe, private, semi-private and general ward accommodation is available for patients.", img: "ward", icon: "bed" },
    { t: "Intensive Care Unit", d: "A 9-bed ICU with monitoring equipment for patients who need intensive care.", icon: "heart" },
    { t: "Emergency and casualty", d: "Explain how patients access emergency assessment, the verified emergency number and whether ambulance support is available. Include a clear statement that the website enquiry form is not for emergencies.", icon: "siren" },
    { t: "Diagnostic support", d: "List only confirmed in-house investigations and clarify whether appointments or preparation are required.", img: "xray", icon: "micro" },
    { t: "Pharmacy", d: "Confirm whether the pharmacy operates 24 hours or according to specific hours. Provide location and contact information.", img: "medicines", icon: "pill" },
    { t: "Ambulance", d: "Confirm availability, service area, dispatch process and contact number.", icon: "ambulance" },
    { t: "Physiotherapy and rehabilitation", d: "Describe the current scope, referral process and appointment arrangements.", img: "care", icon: "dumbbell" },
  ],
};

/* ---------------- EMERGENCY ---------------- */
export const EMERGENCY = {
  title: "Emergency and Critical Care Information | Metro Hospital",
  description:
    "Find verified emergency contact and critical-care information for Metro Multi Speciality Hospital, Rahatani.",
  h1: "Emergency care information",
  intro:
    "Medical emergencies require prompt assessment. This page should provide the hospital's verified emergency contact number, entrance or access instructions, ambulance arrangements and clear information about the services currently available. Do not publish a promise of response time or treatment outcome.",
  signsH: "When to seek emergency help",
  signs: [
    "Severe chest pain or pressure, particularly with breathlessness, sweating or fainting",
    "Sudden facial droop, arm weakness, speech difficulty, sudden loss of balance or sudden vision change",
    "Severe difficulty breathing",
    "Loss of consciousness, seizure or sudden severe confusion",
    "Major injury, uncontrolled bleeding or suspected serious fracture",
    "Severe allergic reaction with breathing difficulty or swelling of the tongue/throat",
    "Severe dehydration or persistent vomiting with altered alertness",
  ],
  closing:
    "This list is not exhaustive. In an emergency, contact local emergency services or attend the nearest appropriate emergency department. Add the hospital's emergency number only after verification.",
  icuH: "ICU information",
  icu:
    "The hospital has a 9-bed ICU with monitoring equipment for patients who need intensive care.",
};

/* ---------------- PATIENT INFORMATION ---------------- */
export const PATIENT = {
  title: "Patient Information | Metro Multi Speciality Hospital",
  description:
    "Find general information about appointments, admission, discharge, reports, patient rights and hospital processes.",
  h1: "Patient information",
  items: [
    { t: "Before visiting", d: "Patients may bring previous prescriptions, investigation reports, a list of current medicines, allergy information and relevant identification or insurance documents. Confirm any department-specific preparation with the hospital." },
    { t: "Consultation", d: "Patients should confirm the doctor's availability and consultation timings before visiting. Appointment procedures and waiting arrangements should be explained accurately." },
    { t: "Admission", d: "The hospital should provide information about admission authorisation, estimated charges, deposit requirements, room categories, attendant policy, consent and documents required." },
    { t: "During the stay", d: "Explain visiting hours, infection-prevention expectations, patient identification, communication with treating teams, food arrangements and how attendants can raise concerns." },
    { t: "Discharge", d: "Describe the process for receiving the discharge summary, prescriptions, investigation reports, follow-up instructions and billing documents." },
    { t: "Patient rights and responsibilities", d: "Publish the hospital's approved patient rights, consent, privacy, grievance and responsibilities information. Ensure that the policy is consistent with applicable law and hospital procedures." },
  ],
};

/* ---------------- INSURANCE ---------------- */
export const INSURANCE = {
  title: "Insurance and Cashless Hospitalisation Information | Metro Hospital",
  description:
    "Find information about insurance documentation, cashless requests and billing processes at Metro Multi Speciality Hospital.",
  h1: "Insurance and cashless information",
  intro:
    "The hospital offers cashless insurance facilities. Please contact the billing or insurance desk for details of accepted insurers, third-party administrators and government schemes.",
  listH: "Information to publish",
  list: [
    "Current insurer and TPA names, with last-updated date",
    "Whether cashless processing is available for planned and emergency admissions",
    "Documents commonly requested by the insurer",
    "Pre-authorisation process and the role of the hospital insurance desk",
    "Explanation that approval is subject to insurer policy terms and authorisation",
    "How patients can obtain an estimate and understand non-payable items",
    "Contact number and operating hours of the insurance desk",
  ],
  closing:
    "Do not promise cashless approval, reimbursement or coverage. Final decisions are made under the applicable insurance policy and insurer/TPA authorisation.",
};

/* ---------------- LEGAL ---------------- */
export const LEGAL = {
  disclaimerH: "Medical information disclaimer",
  privacyH: "Privacy policy content requirements",
  privacy:
    "The final Privacy Policy should explain what personal information is collected through website forms, why it is collected, who can access it, how long it is retained, whether it is shared with service providers, how users can contact the hospital about their information and what security safeguards are used. The policy must reflect the actual website technology and applicable Indian privacy and data-protection law. Do not publish a generic policy that does not match actual data practices.",
  termsH: "Terms of use",
  terms:
    "The Terms of Use should explain permitted use of the website, intellectual property, accuracy and update limitations, external links, enquiry form limitations and emergency limitations. Obtain legal review before publication.",
};
