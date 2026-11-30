export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  minutes: number;
  published: string; // ISO date
  sections: { h: string; p?: string[]; ul?: string[] }[];
  urgent?: string[];
  sources: string[];
};

const S = {
  ada: "American Diabetes Association – Standards of Care in Diabetes",
  idf: "International Diabetes Federation – IDF Diabetes Atlas",
  who: "World Health Organization – Diabetes fact sheet",
  icmr: "ICMR–INDIAB / ICMR Guidelines for Management of Type 2 Diabetes",
  rssdi: "RSSDI Clinical Practice Recommendations for Diabetes",
};

export const POSTS: Post[] = [
  {
    slug: "what-is-diabetes-types-symptoms-diagnosis",
    title: "What Is Diabetes? Types, Symptoms and Diagnosis",
    category: "Diabetes",
    excerpt: "A plain-language introduction to diabetes, the main types, common symptoms and how it is diagnosed.",
    minutes: 5,
    published: "2026-01-10",
    sections: [
      { h: "What diabetes means", p: ["Diabetes is a long-term metabolic condition in which blood glucose stays higher than the normal range. Insulin helps move glucose from the blood into the body's cells. Diabetes can develop when the body makes too little insulin, does not use insulin effectively, or when other conditions affect glucose regulation."] },
      { h: "Main types", ul: ["Type 1 diabetes – an autoimmune condition in which the body produces little or no insulin.", "Type 2 diabetes – commonly linked with insulin resistance and a gradual fall in insulin production.", "Gestational diabetes – high blood glucose first recognised during pregnancy.", "Prediabetes – glucose above normal but below the diabetes threshold."] },
      { h: "Possible symptoms", ul: ["Frequent urination and increased thirst", "Increased hunger or unexplained weight loss", "Persistent tiredness and blurred vision", "Slow-healing wounds or repeated infections", "Tingling or numbness in hands or feet"], p: ["These symptoms can have other causes, and some people with Type 2 diabetes have no obvious symptoms. A blood test and clinical assessment are needed."] },
      { h: "How it is diagnosed", p: ["Diagnosis uses accepted laboratory criteria and clinical context. Tests commonly include fasting plasma glucose, post-meal glucose, HbA1c and, in selected situations, an oral glucose tolerance test."] },
    ],
    urgent: ["Vomiting, abdominal pain, deep or rapid breathing, drowsiness or confusion in someone with high glucose"],
    sources: [S.ada, S.who, S.icmr],
  },
  {
    slug: "type-1-and-type-2-diabetes-key-differences",
    title: "Type 1 Diabetes and Type 2 Diabetes: Key Differences",
    category: "Diabetes",
    excerpt: "How the two most common types of diabetes differ in cause, onset and treatment.",
    minutes: 4,
    published: "2026-01-14",
    sections: [
      { h: "Cause", p: ["Type 1 diabetes is autoimmune: the immune system damages the insulin-producing beta cells. Type 2 diabetes usually involves insulin resistance together with a gradual reduction in insulin production."] },
      { h: "Who is affected", p: ["Type 1 can appear in childhood, adolescence or adulthood. Type 2 is more common in adults, but can occur in young people. Family history, age, body weight and inactivity are among the recognised risk factors for Type 2, though it can occur without them."] },
      { h: "Treatment", p: ["People with Type 1 diabetes need insulin. Type 2 diabetes may be managed with nutrition, activity, oral medicines, injectable medicines or insulin, depending on the individual. Both types need regular review."] },
    ],
    sources: [S.ada, S.who],
  },
  {
    slug: "hba1c-test-meaning-uses-limitations",
    title: "HbA1c Test: Meaning, Uses and Limitations",
    category: "Diabetes",
    excerpt: "What HbA1c measures, how it is used in diagnosis and monitoring, and when results may be misleading.",
    minutes: 4,
    published: "2026-01-20",
    sections: [
      { h: "What it measures", p: ["HbA1c reflects the proportion of haemoglobin that has glucose attached. It gives an estimate of average blood glucose over roughly the previous two to three months."] },
      { h: "How it is used", p: ["It can be used for diagnosis in appropriate circumstances and is widely used to monitor diabetes. It is interpreted together with glucose readings, symptoms, medicines and episodes of low glucose."] },
      { h: "Limitations", p: ["Some forms of anaemia, haemoglobin variants, pregnancy and altered red-cell turnover can affect interpretation. Your clinician will advise how often to test."] },
    ],
    sources: [S.ada, S.rssdi],
  },
  {
    slug: "fasting-and-post-meal-blood-glucose",
    title: "Fasting and Post-Meal Blood Glucose: What Is the Difference?",
    category: "Diabetes",
    excerpt: "Two common glucose tests explained, and why both can matter.",
    minutes: 3,
    published: "2026-01-25",
    sections: [
      { h: "Fasting plasma glucose", p: ["Measured after a period without food. Your healthcare team will explain the required preparation."] },
      { h: "Post-meal (postprandial) glucose", p: ["Measured at a specified time after a meal. It may be used for assessment or monitoring depending on the situation."] },
      { h: "Why interpretation matters", p: ["A single reading never tells the whole story. Results are read alongside symptoms, medicines, HbA1c and the clinician's assessment."] },
    ],
    sources: [S.ada],
  },
  {
    slug: "prediabetes-understanding-blood-glucose-results",
    title: "Prediabetes: Understanding Blood Glucose Results",
    category: "Diabetes",
    excerpt: "What it means when glucose is above normal but below the diabetes range.",
    minutes: 3,
    published: "2026-02-02",
    sections: [
      { h: "What prediabetes is", p: ["Blood glucose levels above the normal range but below the diagnostic threshold for diabetes. It may indicate a higher risk of developing Type 2 diabetes and cardiovascular disease."] },
      { h: "What happens next", p: ["A clinician can explain the result, discuss lifestyle measures such as nutrition and physical activity, and advise on follow-up testing."] },
    ],
    sources: [S.ada, S.who],
  },
  {
    slug: "gestational-diabetes-screening-and-follow-up",
    title: "Gestational Diabetes: Screening and Follow-up",
    category: "Diabetes",
    excerpt: "Why screening is done in pregnancy and why follow-up after delivery matters.",
    minutes: 4,
    published: "2026-02-09",
    sections: [
      { h: "What it is", p: ["Gestational diabetes is high blood glucose first recognised during pregnancy. It needs antenatal assessment and follow-up."] },
      { h: "Care during pregnancy", p: ["Management may include nutrition guidance, suitable physical activity, glucose monitoring and, when recommended, medication. Plans are made by the obstetric and diabetes teams together."] },
      { h: "After delivery", p: ["A history of gestational diabetes is associated with a higher future risk of Type 2 diabetes, so follow-up testing after delivery is important."] },
    ],
    sources: [S.ada, S.idf],
  },
  {
    slug: "diabetes-in-children-why-specialist-assessment-matters",
    title: "Diabetes in Children: Why Specialist Assessment Matters",
    category: "Diabetes",
    excerpt: "Children with diabetes need age-appropriate evaluation, education and family involvement.",
    minutes: 4,
    published: "2026-02-16",
    sections: [
      { h: "Types seen in children", p: ["Type 1 diabetes is an important cause, although Type 2 diabetes can also occur in young people."] },
      { h: "Why a specialist approach helps", p: ["Treatment plans, insulin dosing, school and activity planning and family education all need to be age-appropriate and guided by clinicians experienced in paediatric diabetes."] },
    ],
    urgent: ["Vomiting, abdominal pain, fast breathing or drowsiness in a child with known or suspected diabetes"],
    sources: [S.ada, S.idf],
  },
  {
    slug: "diabetic-neuropathy-symptoms-and-evaluation",
    title: "Diabetic Neuropathy: Symptoms and Evaluation",
    category: "Diabetes",
    excerpt: "Nerve damage linked to diabetes can start quietly. Here is what to look out for.",
    minutes: 4,
    published: "2026-02-23",
    sections: [
      { h: "What it is", p: ["Diabetic neuropathy is nerve damage associated with diabetes. It often begins in the feet."] },
      { h: "Symptoms", ul: ["Burning, tingling or pain", "Numbness or reduced sensation", "Difficulty noticing cuts or blisters"] },
      { h: "Evaluation", p: ["Assessment may include symptom review, examination of sensation and reflexes, and evaluation for other possible causes."] },
    ],
    sources: [S.ada, S.rssdi],
  },
  {
    slug: "diabetic-kidney-disease-tests-used-for-monitoring",
    title: "Diabetic Kidney Disease: Tests Used for Monitoring",
    category: "Diabetes",
    excerpt: "Early kidney changes may not cause symptoms, so regular testing matters.",
    minutes: 3,
    published: "2026-03-02",
    sections: [
      { h: "Why monitoring matters", p: ["Diabetes can damage the small blood vessels of the kidneys. Early disease may produce no symptoms."] },
      { h: "Common tests", ul: ["eGFR, estimated from a blood test", "Urine albumin-to-creatinine ratio", "Blood pressure measurement"] },
      { h: "Reducing risk", p: ["Blood pressure and glucose management are important parts of reducing kidney risk. Your clinician will recommend how often to test."] },
    ],
    sources: [S.ada, S.rssdi],
  },
  {
    slug: "diabetic-foot-care-daily-checks-and-warning-signs",
    title: "Diabetic Foot Care: Daily Checks and Warning Signs",
    category: "Diabetes",
    excerpt: "Simple daily habits that help catch foot problems early.",
    minutes: 4,
    published: "2026-03-09",
    sections: [
      { h: "Why feet need attention", p: ["Nerve damage, reduced circulation, deformity and infection can increase the risk of ulcers and other complications."] },
      { h: "Daily habits", ul: ["Inspect the soles and between the toes every day", "Wear suitable footwear and avoid walking barefoot", "Seek advice for blisters, cuts, colour changes, swelling, warmth or discharge"] },
      { h: "Important", p: ["Do not try to treat a serious foot wound at home without medical assessment."] },
    ],
    urgent: ["A wound that is not healing", "Spreading redness, swelling or discharge", "A foot that turns pale, blue or black"],
    sources: [S.ada, S.rssdi],
  },
  {
    slug: "hypoglycaemia-symptoms-and-immediate-safety-steps",
    title: "Hypoglycaemia: Symptoms and Immediate Safety Steps",
    category: "Diabetes",
    excerpt: "Recognising low blood glucose and why an individual action plan matters.",
    minutes: 4,
    published: "2026-03-16",
    sections: [
      { h: "What it is", p: ["Hypoglycaemia means blood glucose has fallen below a safe level."] },
      { h: "Symptoms", ul: ["Sweating and shaking", "Hunger, palpitations or dizziness", "Irritability, confusion or altered behaviour"] },
      { h: "Action plan", p: ["People at risk should receive an individual action plan from their clinician, including how to treat low readings and when emergency help is needed. Severe episodes can cause seizures or loss of consciousness."] },
    ],
    urgent: ["Seizure or loss of consciousness", "Unable to swallow safely", "Symptoms not improving after the treatment in your action plan"],
    sources: [S.ada, S.rssdi],
  },
  {
    slug: "diabetes-and-heart-health",
    title: "Diabetes and Heart Health",
    category: "Diabetes",
    excerpt: "Why diabetes is associated with higher cardiovascular risk and what assessment may include.",
    minutes: 3,
    published: "2026-03-23",
    sections: [
      { h: "The connection", p: ["Diabetes is associated with increased risk of cardiovascular disease."] },
      { h: "What assessment may include", ul: ["Blood pressure", "Cholesterol", "Smoking status", "Kidney health and family history"] },
    ],
    urgent: ["Chest pain", "Severe breathlessness", "Fainting or sudden neurological symptoms"],
    sources: [S.ada, S.idf],
  },
  {
    slug: "diabetes-and-eye-health",
    title: "Diabetes and Eye Health",
    category: "Diabetes",
    excerpt: "Regular eye checks can pick up diabetes-related changes before vision is affected.",
    minutes: 3,
    published: "2026-03-30",
    sections: [
      { h: "How diabetes affects the eyes", p: ["Persistently elevated glucose can damage blood vessels in the retina. Diabetes may also increase the risk of cataract and glaucoma."] },
      { h: "Screening", p: ["Retinal screening at intervals advised by your treating team can help identify changes early."] },
    ],
    urgent: ["Sudden vision loss or sudden change in vision"],
    sources: [S.ada, S.rssdi],
  },
  {
    slug: "nutrition-and-diabetes-individualised-meal-planning",
    title: "Nutrition and Diabetes: Individualised Meal Planning",
    category: "Diabetes",
    excerpt: "Why there is no single diabetes diet, and what a personalised plan considers.",
    minutes: 4,
    published: "2026-04-06",
    sections: [
      { h: "No one-size-fits-all", p: ["Advice may cover meal timing, carbohydrate sources, portions, fibre, protein, fats and beverages. There is no single meal plan suitable for everyone."] },
      { h: "What a plan considers", ul: ["Age, culture and food preferences", "Kidney function and pregnancy", "Activity level and medicines", "Other medical conditions"] },
    ],
    sources: [S.ada, S.icmr],
  },
  {
    slug: "physical-activity-and-diabetes-safety",
    title: "Physical Activity and Diabetes: Safety Considerations",
    category: "Diabetes",
    excerpt: "Activity helps glucose regulation, but the right type and intensity depend on the person.",
    minutes: 3,
    published: "2026-04-13",
    sections: [
      { h: "Benefits", p: ["Regular activity can support glucose regulation, cardiovascular health, strength and general wellbeing."] },
      { h: "Safety", p: ["The right activity depends on age, fitness, heart health, complications and medicines. People using insulin or certain glucose-lowering medicines may need advice on preventing low glucose during or after exercise."] },
    ],
    sources: [S.ada],
  },
  // Other specialties
  {
    slug: "understanding-blood-pressure",
    title: "Understanding Blood Pressure",
    category: "Cardiology",
    excerpt: "What the two numbers mean and why regular checks matter.",
    minutes: 3,
    published: "2026-04-20",
    sections: [
      { h: "What it is", p: ["Blood pressure is the force of blood against artery walls. It is written as two numbers: systolic (when the heart beats) and diastolic (between beats)."] },
      { h: "Why check it", p: ["High blood pressure often has no symptoms but is associated with heart, brain and kidney problems. Targets vary by person, so ask your clinician what is right for you."] },
    ],
    urgent: ["Very high readings with chest pain, severe headache, weakness or breathlessness"],
    sources: ["World Heart Federation", "ESC / AHA hypertension guidance"],
  },
  {
    slug: "recognising-stroke-warning-signs",
    title: "Recognising Stroke Warning Signs",
    category: "Neurology",
    excerpt: "Sudden symptoms that need immediate emergency care.",
    minutes: 3,
    published: "2026-04-27",
    sections: [
      { h: "Warning signs", ul: ["Sudden facial droop", "Sudden weakness in an arm or leg", "Speech difficulty", "Sudden loss of balance or vision change"] },
      { h: "What to do", p: ["These can indicate stroke and need immediate emergency care. Do not wait to see if symptoms pass."] },
    ],
    urgent: ["Any of the signs above, even if they seem to improve"],
    sources: ["World Stroke Organization", "AHA/ASA stroke guidance"],
  },
  {
    slug: "what-do-kidney-function-tests-measure",
    title: "What Do Kidney Function Tests Measure?",
    category: "Nephrology",
    excerpt: "Creatinine, eGFR and urine tests explained.",
    minutes: 3,
    published: "2026-05-04",
    sections: [
      { h: "Blood tests", p: ["Serum creatinine is used to estimate the glomerular filtration rate (eGFR), a measure of how well the kidneys filter blood."] },
      { h: "Urine tests", p: ["Urine tests can look for protein or albumin, which may be an early sign of kidney damage."] },
    ],
    sources: ["KDIGO CKD guideline"],
  },
  {
    slug: "common-causes-of-knee-pain",
    title: "Common Causes of Knee Pain",
    category: "Orthopaedics",
    excerpt: "From wear-and-tear to injuries: what may lie behind knee pain and when to get it assessed.",
    minutes: 3,
    published: "2026-05-11",
    sections: [
      { h: "Possible causes", ul: ["Osteoarthritis", "Ligament or meniscus injury", "Tendon problems", "Inflammatory conditions"] },
      { h: "When to get assessed", p: ["Pain that persists, swelling, locking or giving way, or difficulty bearing weight should be assessed by an orthopaedic clinician."] },
    ],
    urgent: ["Inability to bear weight after injury", "Hot, red, swollen joint with fever"],
    sources: ["AAOS OrthoInfo", "NICE osteoarthritis guidance"],
  },
  {
    slug: "when-should-a-fever-be-medically-evaluated",
    title: "When Should a Fever Be Medically Evaluated?",
    category: "General Medicine",
    excerpt: "General guidance on fevers and when to see a doctor.",
    minutes: 3,
    published: "2026-05-18",
    sections: [
      { h: "Fever is a sign, not a diagnosis", p: ["Many fevers settle with rest and fluids, but some need assessment."] },
      { h: "Consider seeing a doctor if", ul: ["Fever lasts more than a few days", "There is a rash, severe headache or stiff neck", "The person has diabetes, heart, kidney or immune problems", "A young child or older adult is affected"] },
    ],
    urgent: ["Confusion, fits, breathing difficulty or persistent vomiting"],
    sources: ["WHO fever guidance", "NICE fever guidance"],
  },
];

export const POST_CATEGORIES = ["All", ...Array.from(new Set(POSTS.map((p) => p.category)))];
export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug);
