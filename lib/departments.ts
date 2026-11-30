/**
 * Department copy verbatim from the content PDF.
 * `home` = description on the Home page; `text` = description on the Services page.
 */
export type Department = { slug: string; name: string; icon: string; home?: string; text: string };

export const DEPARTMENTS: Department[] = [
  {
    slug: "diabetology", name: "Diabetology", icon: "droplets",
    home: "Information about diabetes evaluation, blood glucose monitoring, medical management and assessment of diabetes-related complications. The diabetes department page provides more detailed information about Type 1 diabetes, Type 2 diabetes, gestational diabetes and diabetes in children.",
    text: "Diabetology focuses on the assessment and medical management of diabetes and related metabolic concerns. The department page should cover diabetes types, symptoms, blood glucose testing, HbA1c, treatment approaches, monitoring and screening for complications. The hospital's existing website lists a diabetic care unit and services relating to juvenile diabetes, gestational diabetes and diabetic foot care; confirm current scope.",
  },
  {
    slug: "general-medicine", name: "General Medicine", icon: "stethoscope",
    home: "Medical assessment of common illnesses, infections, chronic conditions and symptoms that may require physician evaluation. General Medicine may also help coordinate referrals to other specialties when needed.",
    text: "General Medicine evaluates a wide range of adult health concerns, including fever, infections, fatigue, blood pressure, metabolic conditions and other symptoms. A physician reviews medical history and examination findings and may recommend investigations or referral to a specialist.",
  },
  {
    slug: "cardiology", name: "Cardiology", icon: "heart-pulse",
    home: "Evaluation of cardiovascular symptoms and conditions. Depending on clinical assessment, a cardiologist may recommend investigations such as ECG, echocardiography or other tests where available and indicated.",
    text: "Cardiology deals with the heart and circulatory system. Symptoms such as chest discomfort, breathlessness, palpitations, dizziness or swelling may require assessment. The urgency of evaluation depends on the nature and severity of symptoms. Sudden or severe chest pain, severe breathlessness or collapse requires emergency attention.",
  },
  {
    slug: "neurology", name: "Neurology", icon: "brain",
    home: "Assessment of conditions involving the brain, spinal cord, nerves and muscles, including symptoms such as headaches, seizures, weakness, altered sensation and movement difficulties.",
    text: "Neurology evaluates disorders of the brain, spinal cord, peripheral nerves and muscles. Patients may be assessed for headaches, seizures, weakness, tremors, numbness, balance concerns or changes in speech and movement. Sudden facial droop, arm weakness or speech difficulty may indicate stroke and requires immediate emergency care.",
  },
  {
    slug: "nephrology", name: "Nephrology", icon: "bean",
    home: "Medical evaluation of kidney function and kidney-related conditions, including the assessment of relevant blood and urine investigations.",
    text: "Nephrology focuses on kidney health. Assessment may involve blood pressure, kidney function tests, urine tests, electrolyte levels and review of diabetes or other conditions that can affect the kidneys.",
  },
  {
    slug: "gynaecology", name: "Gynaecology", icon: "flower",
    home: "Medical care relating to reproductive health, menstrual concerns, pregnancy-related medical issues and gynaecological conditions, depending on the services offered.",
    text: "Gynaecology addresses reproductive and menstrual health, pelvic symptoms and other gynaecological conditions. The assessment and investigations depend on age, symptoms, medical history and clinical findings.",
  },
  {
    slug: "orthopaedics", name: "Orthopaedics", icon: "bone",
    home: "Evaluation of conditions involving bones, joints, muscles, ligaments and other parts of the musculoskeletal system.",
    text: "Orthopaedics evaluates musculoskeletal conditions involving bones, joints, muscles, ligaments and tendons. Common reasons for assessment include joint pain, injury, swelling, stiffness, fractures and mobility difficulties.",
  },
  {
    slug: "general-surgery", name: "General Surgery", icon: "scissors",
    home: "Assessment of conditions that may require surgical management. The decision to operate depends on the diagnosis, clinical findings and discussion between the patient and treating surgeon.",
    text: "General Surgery assesses conditions that may require an operation or other surgical intervention. The surgeon considers the diagnosis, severity, investigations, general health, risks, alternatives and patient preferences before recommending a treatment plan.",
  },
  {
    slug: "ent", name: "ENT", icon: "ear",
    home: "Assessment of conditions involving the ear, nose and throat, including hearing, nasal and throat-related symptoms.",
    text: "ENT evaluates conditions affecting the ear, nose and throat, including hearing difficulty, ear pain, nasal obstruction, sinus symptoms, voice changes and throat complaints.",
  },
  {
    slug: "pulmonology", name: "Pulmonology", icon: "wind",
    text: "Pulmonology focuses on respiratory health and conditions affecting the lungs and airways. Evaluation may be needed for persistent cough, wheezing, breathlessness and other respiratory symptoms.",
  },
  {
    slug: "urology", name: "Urology", icon: "filter",
    text: "Urology assesses conditions involving the urinary tract and, where relevant, the male reproductive system. Symptoms such as urinary difficulty, blood in urine, recurrent urinary infections or renal/ureteric stones may require evaluation.",
  },
  {
    slug: "spine-surgery", name: "Spine Surgery", icon: "activity",
    text: "Spine-related assessment may be required for back or neck pain, nerve compression symptoms, spinal injuries and certain structural conditions. Treatment options depend on diagnosis and may include non-surgical care or surgery where indicated.",
  },
  {
    slug: "physiotherapy", name: "Physiotherapy", icon: "dumbbell",
    text: "Physiotherapy may support rehabilitation, mobility, strength, balance and functional recovery. The programme should be based on an individual assessment and the patient's goals and medical condition.",
  },
  {
    slug: "plastic-surgery", name: "Plastic and Reconstructive Surgery", icon: "shield-plus",
    text: "This specialty may address reconstruction following injury, disease or other conditions, as well as selected plastic surgical procedures. Describe only services actually offered and avoid appearance-based promotional claims.",
  },
  {
    slug: "onco-surgery", name: "Onco Surgery", icon: "ribbon",
    text: "Onco surgery involves surgical evaluation and management of selected cancers. Decisions are usually made in coordination with relevant oncology specialists and depend on cancer type, stage, investigations and overall health.",
  },
  {
    slug: "paediatrics", name: "Paediatrics", icon: "baby",
    text: "Paediatrics addresses the health needs of infants, children and adolescents. Assessment may include growth, development, common childhood illnesses, nutrition and preventive health.",
  },
];

export const getDepartment = (slug: string) => DEPARTMENTS.find((d) => d.slug === slug);
