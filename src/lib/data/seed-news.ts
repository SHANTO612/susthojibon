export interface NewsArticleRecord {
  id: string;
  title: string;
  title_bn: string;
  summary_en: string;
  summary_bn: string;
  source_name: string;
  source_url: string;
  category:
    | "nutrition"
    | "heart_health"
    | "blood_pressure"
    | "cholesterol"
    | "diabetes"
    | "obesity"
    | "mental_health"
    | "exercise"
    | "food_safety"
    | "research"
    | "lifestyle";
  content_type: "research_finding" | "medical_recommendation" | "public_health_update";
  is_ai_summary: number;
  is_featured: number;
  published_at: string;
  fetched_at: string;
  dedup_hash: string;
}

export const VERIFIED_SEED_NEWS: NewsArticleRecord[] = [
  {
    id: "seed-who-sodium-2025",
    title: "WHO Global Guidelines: Reducing Sodium Intake to Less Than 2 Grams Per Day",
    title_bn: "বিশ্ব স্বাস্থ্য সংস্থা (WHO): দৈনিক লবণ গ্রহণ ৫ গ্রামের নিচে রাখার পরামর্শ",
    summary_en:
      "The World Health Organization recommends adults consume less than 2,000 mg of sodium (under 5 grams, or about 1 teaspoon, of salt) daily to help reduce blood pressure and lower cardiovascular disease risk.",
    summary_bn:
      "বিশ্ব স্বাস্থ্য সংস্থার (WHO) নির্দেশিকা অনুযায়ী প্রাপ্তবয়স্কদের প্রতিদিন ২,০০০ মি.গ্রা.-এর কম সোডিয়াম (অর্থাৎ ১ চা চামচের কম বা ৫ গ্রামের নিচে লবণ) গ্রহণ করা উচিত। অতিরিক্ত লবণ ও প্রসেসড খাবার কমালে উচ্চ রক্তচাপ ও হৃদরোগের ঝুঁকি কমাতে সহায়তা হয়। রান্নায় অতিরিক্ত আলগা লবণ বাদ দিয়ে লেবু, রসুন ও প্রাকৃতিক মসলা ব্যবহার করা সাশ্রয়ী ও স্বাস্থ্যকর।",
    source_name: "World Health Organization (WHO)",
    source_url: "https://www.who.int/news-room/fact-sheets/detail/salt-reduction",
    category: "blood_pressure",
    content_type: "medical_recommendation",
    is_ai_summary: 1,
    is_featured: 1,
    published_at: "2026-12-15T06:00:00+06:00",
    fetched_at: "2026-12-16T06:00:00+06:00",
    dedup_hash: "seed-who-sodium-guideline",
  },
  {
    id: "seed-who-healthy-diet",
    title: "WHO Healthy Diet Principles: Whole Grains, Legumes, Vegetables & Limiting Trans Fats",
    title_bn: "WHO সুষম খাদ্য নির্দেশিকা: শাকসবজি, ডাল ও কম ট্রান্স-ফ্যাট খাবারের গুরুত্ব",
    summary_en:
      "WHO emphasizes eating at least 400 g (5 portions) of fruits and vegetables daily, prioritizing legumes, whole grains, and limiting free sugars below 10% and saturated fats below 10% of total energy intake.",
    summary_bn:
      "WHO-এর সুষম খাদ্য নির্দেশিকা অনুযায়ী প্রতিদিন অন্তত ৪০০ গ্রাম (প্রায় ৫ পরিবেশন) ফল ও শাকসবজি, পর্যাপ্ত ডাল ও পূর্ণ শস্য খাওয়া উচিত। বাড়তি চিনি মোট ক্যালোরির ১০%-এর নিচে এবং সম্পৃক্ত চর্বি ও শিল্পজাত ট্রান্স-ফ্যাট (যেমন ডালডা বা বারবার ভাজা তেল) যথাসম্ভব এড়িয়ে চলার পরামর্শ দেওয়া হয়েছে।",
    source_name: "World Health Organization (WHO)",
    source_url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
    category: "nutrition",
    content_type: "medical_recommendation",
    is_ai_summary: 1,
    is_featured: 1,
    published_at: "2026-12-14T09:00:00+06:00",
    fetched_at: "2026-12-16T06:00:00+06:00",
    dedup_hash: "seed-who-healthy-diet",
  },
  {
    id: "seed-cdc-heart-cholesterol",
    title: "CDC Guidance on Managing LDL Cholesterol Through Lifestyle and Clinical Care",
    title_bn: "রক্তে এলডিএল (LDL) কোলেস্টেরল নিয়ন্ত্রণে জীবনযাপন ও চিকিৎসকের পরামর্শ: CDC",
    summary_en:
      "The CDC notes that high LDL cholesterol often has no symptoms. Choosing foods rich in soluble fiber, reducing saturated and trans fats, staying physically active, and following prescribed treatment plans are key protective steps.",
    summary_bn:
      "CDC-এর তথ্যমতে উচ্চ এলডিএল কোলেস্টেরলের সাধারণত কোনো তাৎক্ষণিক উপসর্গ থাকে না। দ্রবণীয় আঁশযুক্ত খাবার (যেমন ওটস, ডাল, ঢেঁড়স, পেয়ারা) গ্রহণ, সম্পৃক্ত চর্বি কমানো, নিয়মিত হাঁটা এবং চিকিৎসকের নির্ধারিত ওষুধ ও পরীক্ষা চালিয়ে যাওয়া হৃদযন্ত্র সুরক্ষায় গুরুত্বপূর্ণ।",
    source_name: "Centers for Disease Control and Prevention (CDC)",
    source_url: "https://www.cdc.gov/cholesterol/about/index.html",
    category: "cholesterol",
    content_type: "medical_recommendation",
    is_ai_summary: 1,
    is_featured: 1,
    published_at: "2026-12-13T10:30:00+06:00",
    fetched_at: "2026-12-16T06:00:00+06:00",
    dedup_hash: "seed-cdc-cholesterol",
  },
  {
    id: "seed-nhlbi-dash-diet",
    title: "NIH NHLBI: DASH Eating Plan Research Shows Measurable Blood Pressure Support",
    title_bn: "NIH গবেষণা: DASH খাদ্যাভ্যাস রক্তচাপ নিয়ন্ত্রণে সহায়ক ভূমিকা রাখে",
    summary_en:
      "Clinical trials supported by the National Heart, Lung, and Blood Institute found that the DASH eating plan—rich in potassium, magnesium, calcium, fiber, and low in sodium—supports healthy blood pressure levels alongside medical care.",
    summary_bn:
      "যুক্তরাষ্ট্রের ন্যাশনাল ইনস্টিটিউট অব হেলথ (NIH)-এর গবেষণায় দেখা গেছে, পটাশিয়াম, ম্যাগনেসিয়াম ও আঁশসমৃদ্ধ এবং কম সোডিয়ামযুক্ত DASH খাদ্যাভ্যাস রক্তচাপ নিয়ন্ত্রণে সহায়ক। বাংলাদেশের কলা, পালং শাক, লাল শাক, ডাল, টক দই ও কম লবণের রান্না এই নীতির সাথে সামঞ্জস্যপূর্ণ। তবে এটি চিকিৎসকের ওষুধের বিকল্প নয়।",
    source_name: "NIH / NHLBI",
    source_url: "https://www.nhlbi.nih.gov/education/dash-eating-plan",
    category: "heart_health",
    content_type: "research_finding",
    is_ai_summary: 1,
    is_featured: 0,
    published_at: "2026-12-12T08:00:00+06:00",
    fetched_at: "2026-12-16T06:00:00+06:00",
    dedup_hash: "seed-nih-dash",
  },
  {
    id: "seed-who-physical-activity",
    title: "WHO Physical Activity Guidelines: 150 Minutes of Moderate Movement Per Week",
    title_bn: "সপ্তাহে অন্তত ১৫০ মিনিট মাঝারি ব্যায়াম বা দ্রুত হাঁটার পরামর্শ: WHO",
    summary_en:
      "WHO recommends adults engage in 150 to 300 minutes of moderate-intensity aerobic activity—such as brisk walking or cycling—each week to support heart health, metabolic balance, and mental wellbeing.",
    summary_bn:
      "বিশ্ব স্বাস্থ্য সংস্থার মতে প্রাপ্তবয়স্কদের সপ্তাহে ১৫০ থেকে ৩০০ মিনিট মাঝারি গতির ব্যায়াম (যেমন প্রতিদিন ৩০ মিনিট দ্রুত হাঁটা) করা উচিত। এটি ডায়াবেটিস, ওজন বৃদ্ধি ও মানসিক চাপ কমাতে সাহায্য করে এবং কোনো বাড়তি খরচ ছাড়াই সুস্থ থাকার অন্যতম কার্যকর উপায়।",
    source_name: "World Health Organization (WHO)",
    source_url: "https://www.who.int/news-room/fact-sheets/detail/physical-activity",
    category: "exercise",
    content_type: "medical_recommendation",
    is_ai_summary: 1,
    is_featured: 0,
    published_at: "2026-12-11T07:30:00+06:00",
    fetched_at: "2026-12-16T06:00:00+06:00",
    dedup_hash: "seed-who-exercise",
  },
  {
    id: "seed-nhs-diabetes-diet",
    title: "NHS Guide: Balanced Carbohydrate Portions and High-Fiber Foods for Type 2 Diabetes",
    title_bn: "ডায়াবেটিস ও রক্তের শর্করা নিয়ন্ত্রণে পরিমিত ভাত-রুটি ও আঁশের ভূমিকা: NHS",
    summary_en:
      "The UK National Health Service advises balancing carbohydrate portions with vegetables, lean proteins, and high-fiber pulses rather than skipping meals, helping avoid sharp blood glucose spikes.",
    summary_bn:
      "যুক্তরাজ্যের NHS-এর নির্দেশনা অনুযায়ী খাবার পুরোপুরি বন্ধ না করে ভাত বা রুটির পরিমাণ নিয়ন্ত্রণ করা এবং সাথে প্রচুর শাকসবজি, ডাল ও মাছ/ডিম রাখা রক্তের শর্করা স্থিতিশীল রাখতে সাহায্য করে। লাল আটার রুটি ও সবজি ফাইবার বাড়ায়।",
    source_name: "UK National Health Service (NHS)",
    source_url: "https://www.nhs.uk/conditions/type-2-diabetes/food-and-keeping-active/",
    category: "diabetes",
    content_type: "medical_recommendation",
    is_ai_summary: 1,
    is_featured: 0,
    published_at: "2026-12-10T11:00:00+06:00",
    fetched_at: "2026-12-16T06:00:00+06:00",
    dedup_hash: "seed-nhs-diabetes",
  },
  {
    id: "seed-fao-food-safety",
    title: "FAO & WHO Five Keys to Safer Food: Protecting Families from Foodborne Illness",
    title_bn: "নিরাপদ খাদ্য ও রান্নাঘরের স্বাস্থ্যবিধি: FAO ও WHO-এর ৫টি মূল নিয়ম",
    summary_en:
      "FAO and WHO highlight five practical food safety steps: keep clean, separate raw and cooked foods, cook thoroughly, keep food at safe temperatures, and use safe water and raw materials.",
    summary_bn:
      "জাতিসংঘের খাদ্য ও কৃষি সংস্থা (FAO) এবং WHO নিরাপদ খাদ্যের জন্য ৫টি মূল অভ্যাসের কথা বলেছে: হাত ও রান্নার পাত্র পরিষ্কার রাখা, কাঁচা ও রান্না করা খাবার আলাদা রাখা, ভালোভাবে সেদ্ধ করা, নিরাপদ তাপমাত্রায় খাবার সংরক্ষণ এবং বিশুদ্ধ পানি ব্যবহার করা।",
    source_name: "FAO / World Health Organization",
    source_url: "https://www.who.int/activities/promoting-safe-food-handling",
    category: "food_safety",
    content_type: "public_health_update",
    is_ai_summary: 1,
    is_featured: 0,
    published_at: "2026-12-09T09:15:00+06:00",
    fetched_at: "2026-12-16T06:00:00+06:00",
    dedup_hash: "seed-fao-food-safety",
  },
  {
    id: "seed-harvard-soluble-fiber",
    title: "Harvard Health Research Summary: How Soluble Fiber Binds LDL Cholesterol",
    title_bn: "গবেষণা সারসংক্ষেপ: দ্রবণীয় ফাইবার যেভাবে কোলেস্টেরল কমাতে সহায়তা করে (Harvard Health)",
    summary_en:
      "Harvard Health reviews evidence showing that 5 to 10 grams or more of viscous soluble fiber per day—found in oats, beans, lentils, okra, and eggplant—can modestly lower LDL cholesterol by binding bile acids in the digestive tract.",
    summary_bn:
      "হার্ভার্ড হেলথের প্রকাশিত গবেষণা পর্যালোচনায় বলা হয়েছে, প্রতিদিন ৫ থেকে ১০ গ্রাম বা তার বেশি দ্রবণীয় ফাইবার গ্রহণ করলে তা পরিপাকতন্ত্রে পিত্তরসের সাথে যুক্ত হয়ে এলডিএল কোলেস্টেরল কিছুটা কমাতে সাহায্য করে। বাংলাদেশের সহজলভ্য ঢেঁড়স, বেগুন, মসুর ডাল, পেয়ারা ও ওটস এর চমৎকার উৎস।",
    source_name: "Harvard Health Publishing",
    source_url: "https://www.health.harvard.edu/heart-health/11-foods-that-lower-cholesterol",
    category: "research",
    content_type: "research_finding",
    is_ai_summary: 1,
    is_featured: 0,
    published_at: "2026-12-08T12:00:00+06:00",
    fetched_at: "2026-12-16T06:00:00+06:00",
    dedup_hash: "seed-harvard-fiber",
  },
];
