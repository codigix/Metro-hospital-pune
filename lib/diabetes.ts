/**
 * Diabetes content – copied verbatim from the approved content PDF (Page 4 – Diabetology / Diabetes Care).
 * Do not reword. Articles in the blog cluster are assembled ONLY from these passages.
 */
export type Passage = { h?: string; p?: string[]; lead?: string; list?: string[]; after?: string };

export const D: Record<string, Passage> = {
  intro1: { p: ["Diabetes is a long-term metabolic condition in which blood glucose levels remain higher than the normal range. Glucose is an important source of energy, and insulin helps move glucose from the bloodstream into the body's cells. Diabetes can develop when the body does not produce enough insulin, does not use insulin effectively, or when other disease processes affect glucose regulation."] },
  intro2: { p: ["People living with diabetes may need ongoing medical review, blood glucose monitoring, medication, nutrition planning, physical activity guidance and assessment for possible complications. The type of care depends on the type of diabetes, age, health status, other medical conditions, treatment response and individual circumstances."] },
  intro3: { p: ["Metro Multi Speciality Hospital is located in Rahatani, Pimpri-Chinchwad. The existing hospital website lists diabetology and a diabetic care unit. Patients seeking a diabetologist in Pimpri Chinchwad can use this page to understand the general scope of diabetes evaluation and the hospital's verified consultation arrangements. Confirm the current doctor, appointment schedule and available services with the hospital before visiting."] },

  type1: { h: "Type 1 diabetes", p: ["Type 1 diabetes is an autoimmune condition in which the immune system attacks the insulin-producing beta cells in the pancreas. As a result, the body produces little or no insulin. People with Type 1 diabetes need insulin as part of their treatment. It can develop during childhood, adolescence or adulthood. Symptoms may include increased thirst, frequent urination, unexplained weight loss, fatigue and blurred vision. Sudden onset of symptoms, vomiting, abdominal pain, deep or rapid breathing, drowsiness or confusion can be signs of a serious complication and require urgent medical attention."] },
  type2: { h: "Type 2 diabetes", p: ["Type 2 diabetes is commonly associated with insulin resistance and a gradual reduction in the body's ability to produce enough insulin. Risk factors can include family history, age, excess body weight, physical inactivity, previous gestational diabetes and certain metabolic conditions. However, it can also occur in people without these recognised risk factors. Some people have no obvious symptoms, which is why testing may be advised based on individual risk and clinical guidance."] },
  gestational: { h: "Gestational diabetes", p: ["Gestational diabetes is high blood glucose first recognised during pregnancy. It requires appropriate antenatal assessment and follow-up. Management may include nutrition guidance, physical activity where suitable, blood glucose monitoring and medication when recommended by the treating team. Follow-up after delivery is important because a history of gestational diabetes is associated with a higher future risk of Type 2 diabetes."] },
  prediabetes: { h: "Prediabetes", p: ["Prediabetes refers to blood glucose levels that are above the normal range but below the diagnostic threshold for diabetes. It may indicate an increased risk of developing Type 2 diabetes and cardiovascular disease. A clinician can explain the test results and discuss appropriate lifestyle measures and follow-up."] },
  children: { h: "Diabetes in children and adolescents", p: ["Diabetes in children requires age-appropriate evaluation, treatment planning, education and family involvement. Type 1 diabetes is an important cause, although Type 2 diabetes can also occur in young people. The treatment plan should be guided by clinicians experienced in paediatric diabetes. The hospital's existing website mentions juvenile diabetes care; confirm whether this service is currently provided and which specialist is responsible."] },

  symptoms: {
    h: "Symptoms that may require diabetes evaluation",
    lead: "Possible symptoms of diabetes include:",
    list: [
      "Frequent urination, including waking at night to urinate", "Increased thirst", "Increased hunger", "Unexplained weight loss",
      "Persistent tiredness or weakness", "Blurred vision", "Slow-healing cuts or wounds", "Repeated skin, urinary or other infections",
      "Tingling, burning or numbness in the hands or feet",
    ],
    after: "These symptoms can have causes other than diabetes. A blood test and clinical assessment are needed to determine the cause. Some people with Type 2 diabetes have few or no symptoms, so testing may be appropriate based on risk factors and medical advice.",
  },
  when: {
    h: "When should someone consult a diabetes doctor?",
    p: [
      "A person may need a diabetes consultation if a screening test shows elevated blood glucose, an HbA1c result is outside the normal range, symptoms suggest possible diabetes, diabetes has already been diagnosed, medication needs review, glucose readings are frequently outside the agreed range, or there are concerns involving the eyes, kidneys, nerves, heart or feet.",
      "People with diabetes who develop severe weakness, confusion, repeated vomiting, difficulty breathing, loss of consciousness, severe dehydration or other acute symptoms should seek urgent medical care rather than waiting for a routine appointment.",
    ],
  },

  diagnosisIntro: { h: "How diabetes is diagnosed", p: ["Diagnosis is based on accepted laboratory criteria and clinical context. Common tests include:"] },
  fasting: { h: "Fasting plasma glucose", p: ["This test measures blood glucose after a period of fasting. The healthcare team will explain the required preparation and interpretation."] },
  postmeal: { h: "Post-meal / postprandial glucose", p: ["This test measures blood glucose at a specified time after a meal. It may be used as part of monitoring or assessment, depending on the clinical situation."] },
  hba1c: { h: "HbA1c", p: ["HbA1c reflects the proportion of haemoglobin with glucose attached and provides an estimate of average blood glucose over approximately two to three months. It is used for diagnosis in appropriate circumstances and for monitoring diabetes. Certain conditions, including some forms of anaemia, haemoglobin variants, pregnancy and altered red-cell turnover, can affect interpretation."] },
  ogtt: { h: "Oral glucose tolerance test", p: ["An oral glucose tolerance test measures the body's response to a standardised glucose drink. It may be used in selected diagnostic situations, including assessment for gestational diabetes, according to the applicable protocol."] },
  otherTests: { h: "Other tests", p: ["Depending on the patient's condition, a clinician may request kidney function tests, urine albumin assessment, lipid profile, liver tests, blood pressure measurement or other investigations. No single list of tests is necessary for every person with diabetes."] },

  monitoring: {
    h: "Understanding diabetes monitoring",
    p: [
      "Monitoring is individualised. Some people use a home glucose meter, while others may be advised to use continuous glucose monitoring. The frequency and timing of readings depend on the type of diabetes, medicines, risk of hypoglycaemia, pregnancy status and treatment goals. Patients should be taught how to use monitoring devices correctly and how to respond to readings outside their agreed range.",
      "HbA1c is one part of diabetes follow-up. It should be interpreted alongside glucose readings, symptoms, medication use, hypoglycaemia episodes, other health conditions and the patient's overall circumstances.",
    ],
  },

  nutrition: { h: "Lifestyle and nutrition", p: ["Nutrition planning is an important part of diabetes care. Advice may cover meal timing, carbohydrate sources, portion sizes, fibre-rich foods, protein, fats, beverages and individual nutritional needs. There is no single meal plan suitable for everyone. Recommendations should take account of age, culture, food preferences, kidney function, pregnancy, activity level, medicines and other medical conditions."] },
  activity: { h: "Physical activity", p: ["Regular physical activity can support glucose regulation, cardiovascular health, strength and general wellbeing. The appropriate type and intensity of activity depend on the person's age, fitness, cardiovascular status, complications and medication. People using insulin or certain glucose-lowering medicines may need advice about preventing low blood glucose during or after exercise."] },
  medicines: { h: "Oral medicines and injectable treatments", p: ["Several classes of medicines are used to manage Type 2 diabetes. The choice depends on glucose levels, kidney and liver function, cardiovascular and kidney conditions, weight-related considerations, side-effect profile, cost, patient preference and other clinical factors. Some people may need insulin or other injectable medicines. Medicines should not be started, stopped or adjusted without advice from the treating clinician."] },
  insulin: { h: "Insulin use", p: ["Insulin is essential for people with Type 1 diabetes and may be required in some people with Type 2 or gestational diabetes. Treatment involves selecting an appropriate insulin regimen, learning injection technique, understanding storage and timing, monitoring glucose and recognising hypoglycaemia. Individual instructions should come from the treating team."] },
  hypo: { h: "Preventing and recognising hypoglycaemia", p: ["Hypoglycaemia means blood glucose has fallen below a safe level. Symptoms can include sweating, shaking, hunger, palpitations, dizziness, irritability, confusion or altered behaviour. Severe hypoglycaemia can cause seizures or loss of consciousness. People at risk should receive an individual action plan from their clinician, including how to treat low readings and when emergency help is needed."] },

  eye: { h: "Diabetic eye disease", p: ["Persistently elevated blood glucose can damage blood vessels in the retina. Diabetes may also increase the risk of cataract and glaucoma. Regular eye assessment, including retinal screening at intervals advised by the treating team, can help identify changes before vision is affected. Sudden vision loss or a sudden change in vision requires urgent assessment."] },
  kidney: { h: "Diabetic kidney disease", p: ["Diabetes can damage the small blood vessels in the kidneys. Early kidney disease may not cause symptoms. Monitoring may include estimated glomerular filtration rate (eGFR) from a blood test and urine albumin-to-creatinine ratio. Blood pressure and glucose management are important parts of reducing kidney risk. The existing hospital website mentions diabetic nephropathy; confirm whether dedicated kidney assessment is provided within the hospital."] },
  neuropathy: { h: "Diabetic neuropathy", p: ["Diabetic neuropathy refers to nerve damage associated with diabetes. It may cause burning, tingling, numbness, pain or reduced sensation, often beginning in the feet. Reduced sensation can make it harder to notice injuries. Clinical assessment may include symptom review, examination of sensation and reflexes, and evaluation for other possible causes."] },
  foot: { h: "Diabetic foot care", p: ["Foot care is important because nerve damage, reduced circulation, deformity and infection can increase the risk of ulcers and other complications. People with diabetes should inspect their feet regularly, including the soles and between the toes, use suitable footwear, avoid walking barefoot and seek advice for blisters, cuts, colour changes, swelling, warmth, discharge or wounds that are not healing. Do not attempt to treat a serious foot wound at home without medical assessment."] },
  cardio: { h: "Cardiovascular health", p: ["Diabetes is associated with increased risk of cardiovascular disease. Assessment may include blood pressure, cholesterol, smoking status, kidney health, family history and other risk factors. A clinician can discuss measures to reduce overall cardiovascular risk. Chest pain, severe breathlessness, fainting or sudden neurological symptoms require emergency evaluation."] },
  oral: { h: "Oral health and skin health", p: ["People with diabetes may experience gum disease, dry mouth, skin infections or delayed wound healing. Regular dental care, appropriate hygiene and early evaluation of persistent infections or wounds can form part of general diabetes care."] },

  pregnancy: { h: "Diabetes during pregnancy", p: ["Pregnancy in someone with pre-existing diabetes or gestational diabetes requires coordinated care. Blood glucose targets and treatment plans differ during pregnancy and should be managed by the appropriate obstetric and diabetes care team. Medication decisions must be pregnancy-specific. Follow-up after delivery is also important."] },
  older: { h: "Diabetes care in older adults", p: ["For older adults, treatment goals should consider general health, frailty, cognitive function, kidney function, nutrition, risk of falls, medication burden and the person's ability to manage treatment. A plan that is suitable for one individual may not be appropriate for another."] },

  bring: {
    h: "What to bring to a diabetes consultation",
    list: [
      "Previous blood glucose and HbA1c reports, if available", "Current medication list, including insulin and supplements",
      "Home glucose readings or glucose-monitoring reports", "Previous kidney, cholesterol or eye examination reports, if available",
      "Details of allergies and other known medical conditions", "Questions about symptoms, medicines, diet, activity or monitoring",
    ],
  },
  listed: {
    h: "Diabetes services listed by the hospital – confirmation required",
    p: ["The existing Metro Multi Speciality Hospital website refers to a Diabetic Care Unit and mentions juvenile diabetes, gestational diabetes, diabetic foot care and complicated diabetes management. It also references diabetic neuropathy and diabetic nephropathy. Before publishing, hospital management should confirm the exact services, responsible specialists, investigations, referral pathways, equipment and consultation arrangements."],
  },
  local: {
    h: "Local diabetes search information",
    p: [
      "Metro Multi Speciality Hospital's stated location is Rahatani, Pimpri-Chinchwad. The page may naturally explain that people searching online for a diabetologist in Pimpri Chinchwad, a diabetes doctor in Pimpri Chinchwad, a diabetes specialist in PCMC or a diabetologist in Rahatani can check the hospital's verified address and consultation availability.",
      "People searching from Pimple Saudagar, Wakad, Kalewadi, Pimpri or Chinchwad should be given accurate directions and travel information. The hospital must not be described as physically located in those localities unless it has a verified branch there. Phrases such as 'near me' should not be used to imply proximity for every searcher.",
    ],
  },
  closing: {
    h: "Diabetes page closing information",
    p: ["For department availability, doctor consultation schedules and current services, contact Metro Multi Speciality Hospital using the verified contact details published on this website. This page is intended for general health education and does not provide individual diagnosis or treatment advice."],
  },
};

export const DIABETES_FAQ = [
  { q: "What is the difference between Type 1 and Type 2 diabetes?", a: "Type 1 diabetes is an autoimmune condition in which the body produces little or no insulin. Type 2 diabetes usually involves insulin resistance and a gradual inability to produce enough insulin. Both require individualised medical care." },
  { q: "Can diabetes occur without symptoms?", a: "Yes. Some people with Type 2 diabetes may not notice symptoms for a long time. Testing may be recommended based on risk factors and clinical guidance." },
  { q: "What does HbA1c measure?", a: "HbA1c estimates average blood glucose over approximately two to three months. Its interpretation may be affected by certain medical conditions." },
  { q: "Does every person with diabetes need insulin?", a: "No. Insulin is essential in Type 1 diabetes and may be needed in some people with Type 2 or gestational diabetes. Treatment is individualised." },
  { q: "Can diabetes affect the kidneys?", a: "Yes. Diabetes can damage the kidneys over time. Kidney function and urine albumin may be monitored as advised by the treating clinician." },
  { q: "Why is foot examination important?", a: "Reduced sensation and circulation changes can make injuries harder to notice and may increase the risk of ulcers and infection." },
  { q: "Can diabetes be managed through diet alone?", a: "Nutrition is important, but many people also need medicines or insulin. Treatment decisions depend on the type of diabetes and individual clinical factors." },
  { q: "How often should HbA1c be checked?", a: "The interval depends on treatment, glucose control, changes in therapy and individual circumstances. The treating clinician will recommend an appropriate schedule." },
  { q: "What is gestational diabetes?", a: "It is diabetes first recognised during pregnancy. It requires monitoring and care from the appropriate clinical team." },
  { q: "Can children develop diabetes?", a: "Yes. Children can develop Type 1 diabetes and, in some circumstances, Type 2 diabetes. Assessment and treatment should be age-appropriate." },
  { q: "When is diabetes an emergency?", a: "Severe confusion, loss of consciousness, repeated vomiting, difficulty breathing, severe dehydration or suspected severe hypoglycaemia requires urgent medical attention." },
];

/** Suggested diabetes blog cluster (PDF titles). Bodies are assembled from the verbatim passages above. */
export type Article = { slug: string; title: string; parts: string[]; faq?: number[] };

export const ARTICLES: Article[] = [
  { slug: "what-is-diabetes-types-symptoms-and-diagnosis", title: "What Is Diabetes? Types, Symptoms and Diagnosis", parts: ["intro1", "intro2", "type1", "type2", "gestational", "prediabetes", "symptoms", "diagnosisIntro", "fasting", "postmeal", "hba1c", "ogtt", "otherTests"] },
  { slug: "type-1-diabetes-and-type-2-diabetes-key-differences", title: "Type 1 Diabetes and Type 2 Diabetes: Key Differences", parts: ["type1", "type2"], faq: [0, 3] },
  { slug: "hba1c-test-meaning-uses-and-limitations", title: "HbA1c Test: Meaning, Uses and Limitations", parts: ["hba1c", "monitoring"], faq: [2, 7] },
  { slug: "fasting-and-post-meal-blood-glucose-what-is-the-difference", title: "Fasting and Post-Meal Blood Glucose: What Is the Difference?", parts: ["diagnosisIntro", "fasting", "postmeal", "ogtt"] },
  { slug: "prediabetes-understanding-blood-glucose-results", title: "Prediabetes: Understanding Blood Glucose Results", parts: ["prediabetes", "type2"] },
  { slug: "gestational-diabetes-screening-and-follow-up", title: "Gestational Diabetes: Screening and Follow-up", parts: ["gestational", "ogtt", "pregnancy"], faq: [8] },
  { slug: "diabetes-in-children-why-specialist-assessment-matters", title: "Diabetes in Children: Why Specialist Assessment Matters", parts: ["children", "type1"], faq: [9] },
  { slug: "diabetic-neuropathy-symptoms-and-evaluation", title: "Diabetic Neuropathy: Symptoms and Evaluation", parts: ["neuropathy", "foot"] },
  { slug: "diabetic-kidney-disease-tests-used-for-monitoring", title: "Diabetic Kidney Disease: Tests Used for Monitoring", parts: ["kidney", "otherTests"], faq: [4] },
  { slug: "diabetic-foot-care-daily-checks-and-warning-signs", title: "Diabetic Foot Care: Daily Checks and Warning Signs", parts: ["foot", "neuropathy"], faq: [5] },
  { slug: "hypoglycaemia-symptoms-and-immediate-safety-steps", title: "Hypoglycaemia: Symptoms and Immediate Safety Steps", parts: ["hypo", "insulin"] },
  { slug: "diabetes-and-heart-health", title: "Diabetes and Heart Health", parts: ["cardio"] },
  { slug: "diabetes-and-eye-health", title: "Diabetes and Eye Health", parts: ["eye"] },
  { slug: "nutrition-and-diabetes-individualised-meal-planning", title: "Nutrition and Diabetes: Individualised Meal Planning", parts: ["nutrition"], faq: [6] },
  { slug: "physical-activity-and-diabetes-safety-considerations", title: "Physical Activity and Diabetes: Safety Considerations", parts: ["activity"] },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
