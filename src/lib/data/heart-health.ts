export interface ChecklistItem {
  id: string;
  title_bn: string;
  title_en: string;
  detail_bn: string;
  detail_en: string;
  category: "diet" | "salt" | "movement" | "sleep_stress";
}

export interface HeartFoodGuidance {
  name_bn: string;
  name_en: string;
  benefit_bn: string;
  benefit_en: string;
  portion_bn: string;
  portion_en: string;
  cost_note_bn: string;
  cost_note_en: string;
}

export interface FoodAlternative {
  expensive_or_unhealthy_bn: string;
  expensive_or_unhealthy_en: string;
  affordable_bd_bn: string;
  affordable_bd_en: string;
  why_bn: string;
  why_en: string;
}

export const FOODS_TO_EAT_MORE: HeartFoodGuidance[] = [
  {
    name_bn: "মসুর ডাল ও মুগ ডাল",
    name_en: "Red & Green Lentils (Masoor & Moong Dal)",
    benefit_bn: "দ্রবণীয় আঁশ, উদ্ভিজ্জ প্রোটিন ও পটাশিয়াম সমৃদ্ধ—রক্তচাপ ও এলডিএল কোলেস্টেরল ব্যবস্থাপনায় সহায়ক।",
    benefit_en: "Rich in soluble fiber, plant protein, and potassium supporting DASH blood pressure & LDL goals.",
    portion_bn: "প্রতিদিন ১-২ বাটি পাতলা বা মাঝারি ঘন ডাল",
    portion_en: "1-2 bowls daily cooked with minimal oil & salt",
    cost_note_bn: "প্রতি বাটি ~৳৭-৮",
    cost_note_en: "~৳7-8 per bowl",
  },
  {
    name_bn: "মলা, কাঁচকি, রুই ও তেলাপিয়া মাছ",
    name_en: "Small Fish (Mola/Kachki), Rui & Tilapia",
    benefit_bn: "প্রাকৃতিক ওমেগা-৩ ও চর্বিহীন প্রোটিন ট্রাইগ্লিসারাইড কমাতে ও হৃদযন্ত্র সুস্থ রাখতে সাহায্য করে।",
    benefit_en: "Provides lean protein and natural omega-3 fatty acids that support healthy triglyceride levels.",
    portion_bn: "সপ্তাহে ৪-৫ দিন ১ মাঝারি টুকরা বা ছোট বাটি",
    portion_en: "4-5 days/week, 1 medium piece or small bowl",
    cost_note_bn: "প্রতি পরিবেশন ~৳২৪-৩৬",
    cost_note_en: "~৳24-36 per serving",
  },
  {
    name_bn: "ঢেঁড়স, বেগুন, লাউ ও পালং/লাল শাক",
    name_en: "Okra, Eggplant, Bottle Gourd & Leafy Greens",
    benefit_bn: "উচ্চ পটাশিয়াম ও সলিউবল ফাইবার সোডিয়ামের প্রভাব ভারসাম্য রাখতে ও কোলেস্টেরল কমাতে সহায়তা করে।",
    benefit_en: "High in potassium and viscous soluble fiber to balance sodium and help lower LDL cholesterol.",
    portion_bn: "দিনে অন্তত ২-৩ বাটি সবজি ও শাক",
    portion_en: "At least 2-3 bowls of cooked/raw vegetables daily",
    cost_note_bn: "প্রতি বাটি ~৳৬-১০",
    cost_note_en: "~৳6-10 per bowl",
  },
  {
    name_bn: "ওটস, লাল আটার রুটি ও লাল চাল",
    name_en: "Oats, Whole Wheat Roti & Unpolished Rice",
    benefit_bn: "পূর্ণ শস্যের বিটা-গ্লুকান ও ফাইবার রক্তে শর্করা ও কোলেস্টেরল নিয়ন্ত্রণে সহায়ক।",
    benefit_en: "Whole-grain fiber and beta-glucan help steady blood sugar and cholesterol levels.",
    portion_bn: "পরিমিত (১ কাপ ভাত বা ২টি রুটি প্রতি বেলায়)",
    portion_en: "Controlled portions (1 cup rice or 2 rotis per meal)",
    cost_note_bn: "প্রতি বেলা ~৳৮-১৬",
    cost_note_en: "~৳8-16 per meal",
  },
  {
    name_bn: "পেয়ারা, কলা, পাকা পেঁপে ও আমলকী",
    name_en: "Guava, Banana, Ripe Papaya & Amla",
    benefit_bn: "অ্যান্টিঅক্সিডেন্ট, ভিটামিন সি ও পটাশিয়ামের চমৎকার সাশ্রয়ী উৎস।",
    benefit_en: "Affordable everyday sources of potassium, soluble fiber, and heart-protective antioxidants.",
    portion_bn: "দিনে ১-২টি মৌসুমি ফল (লবণ ছাড়া)",
    portion_en: "1-2 seasonal fruits daily (without added salt)",
    cost_note_bn: "প্রতিদিন ~৳৮-১২",
    cost_note_en: "~৳8-12 daily",
  },
  {
    name_bn: "লবণ ছাড়া ভাজা চিনাবাদাম ও টক দই",
    name_en: "Unsalted Roasted Peanuts & Plain Yogurt",
    benefit_bn: "স্বাস্থ্যকর মনোআনস্যাচুরেটেড চর্বি এইচডিএল (ভালো কোলেস্টেরল) ধরে রাখতে সহায়ক।",
    benefit_en: "Healthy monounsaturated fats and probiotics support HDL cholesterol and blood pressure balance.",
    portion_bn: "১ ছোট মুঠো বাদাম (২০ গ্রাম) বা আধা কাপ টক দই",
    portion_en: "1 small handful peanuts (20g) or 0.5 cup plain yogurt",
    cost_note_bn: "~৳৭-১৮",
    cost_note_en: "~৳7-18",
  },
];

export const FOODS_TO_LIMIT = [
  {
    name_bn: "অতিরিক্ত লবণ, আচার, সস ও পাপড়/চিপস",
    name_en: "Extra Table Salt, Pickles (Achar), Sauces & Salty Snacks",
    reason_bn: "উচ্চ সোডিয়াম সরাসরি রক্তচাপ বাড়িয়ে দেয়। WHO দৈনিক ৫ গ্রামের কম লবণ গ্রহণের পরামর্শ দেয়।",
    reason_en: "High sodium directly elevates blood pressure. WHO advises staying under 5g salt (2,000mg sodium) daily.",
  },
  {
    name_bn: "ডুবো তেলে ভাজা ফাস্ট ফুড ও পুনর্ব্যবহৃত তেল (শিঙাড়া, পুরি, জিলাপি)",
    name_en: "Deep-Fried Street Foods & Reused Frying Oils",
    reason_bn: "ট্রান্স ফ্যাট ও অক্সিডাইজড তেল খারাপ এলডিএল কোলেস্টেরল বাড়ায় এবং ধমনীর প্রদাহ সৃষ্টি করে।",
    reason_en: "Trans fats and repeatedly heated oils raise LDL cholesterol, lower HDL, and increase arterial stress.",
  },
  {
    name_bn: "চর্বিযুক্ত গরু/খাসির মাংস, মগজ, কলিজা ও পায়া",
    name_en: "Fatty Red Meat, Organ Meats, Skin & Ghee/Dalda",
    reason_bn: "অতিরিক্ত সম্পৃক্ত চর্বি (Saturated Fat) রক্তে এলডিএল কোলেস্টেরল দ্রুত বাড়াতে পারে।",
    reason_en: "High saturated fat and dietary cholesterol can elevate LDL cholesterol levels.",
  },
  {
    name_bn: "চিনিযুক্ত কোমল পানীয়, মিষ্টি ও অতিরিক্ত চিনি-দুধ চা",
    name_en: "Sugary Soft Drinks, Sweets & Excess Sweetened Tea",
    reason_bn: "বাড়তি চিনি রক্তে ট্রাইগ্লিসারাইড এবং পেটের মেদ দ্রুত বাড়িয়ে দেয়।",
    reason_en: "Added sugars rapidly increase blood triglycerides and visceral weight gain.",
  },
  {
    name_bn: "সাদা ময়দার খাবার ও অতিরিক্ত সাদা ভাত",
    name_en: "Refined Flour Bakery Items & Oversized Rice Servings",
    reason_bn: "অতিরিক্ত রিফাইন্ড শর্করা ইনসুলিন রেজিস্ট্যান্স ও ট্রাইগ্লিসারাইড বাড়াতে পারে।",
    reason_en: "Excess refined carbohydrates contribute to elevated triglycerides and blood sugar spikes.",
  },
];

export const BD_FOOD_ALTERNATIVES: FoodAlternative[] = [
  {
    expensive_or_unhealthy_bn: "আমদানি করা স্যামন মাছ বা অ্যাভোকাডো",
    expensive_or_unhealthy_en: "Imported Salmon or Avocado",
    affordable_bd_bn: "মলা/কাঁচকি মাছ, সার্ডিন-সমতুল্য দেশি মাছ + চিনাবাদাম",
    affordable_bd_en: "Small fish (Mola/Kachki), Rui/Tilapia + Roasted Peanuts",
    why_bn: "প্রায় এক-দশমাংশ খরচে প্রাকৃতিক ওমেগা-৩ ও স্বাস্থ্যকর অসম্পৃক্ত চর্বি পাওয়া যায়।",
    why_en: "Delivers omega-3 and monounsaturated fats at a fraction of imported food prices.",
  },
  {
    expensive_or_unhealthy_bn: "কাঠবাদাম বা চিয়া সিড",
    expensive_or_unhealthy_en: "Imported Almonds or Chia Seeds",
    affordable_bd_bn: "ভাজা চিনাবাদাম, তিল বা ইসবগুলের ভুসি",
    affordable_bd_en: "Roasted peanuts, sesame seeds, or Isabgol (psyllium husk)",
    why_bn: "ইসবগুল ও চিনাবাদামে উচ্চ মাত্রার সলিউবল ফাইবার ও ভালো ফ্যাট খুব কম খরচেই মেলে।",
    why_en: "Psyllium husk and peanuts offer soluble fiber and heart-healthy fats at minimal cost.",
  },
  {
    expensive_or_unhealthy_bn: "রাস্তার শিঙাড়া-সমুচা ও প্যাকেটজাত চিপস",
    expensive_or_unhealthy_en: "Deep-fried street snacks & packaged chips",
    affordable_bd_bn: "লবণ ছাড়া মুড়ি + শসা/টমেটো + সিদ্ধ ছোলা বা বাদাম",
    affordable_bd_en: "Unsalted muri + cucumber/tomato + boiled chickpeas or peanuts",
    why_bn: "ট্রান্স ফ্যাট ও অতিরিক্ত লবণ ছাড়াই পেট ভরে এবং বিকেলের ক্ষুধা মেটায়।",
    why_en: "Fills hunger with fiber and protein without trans fats or excess sodium.",
  },
  {
    expensive_or_unhealthy_bn: "অলিভ অয়েল (ব্যয়বহুল)",
    expensive_or_unhealthy_en: "Expensive Extra Virgin Olive Oil",
    affordable_bd_bn: "পরিমিত খাঁটি সরিষার তেল বা রাইস ব্র্যান তেল (দিনে ৩-৪ চা চামচ)",
    affordable_bd_en: "Controlled Mustard Oil or Rice Bran Oil (3-4 tsp/day)",
    why_bn: "অসম্পৃক্ত চর্বি সমৃদ্ধ ও সাশ্রয়ী; তবে যেকোনো তেলই পরিমিত ব্যবহার করতে হবে।",
    why_en: "Rich in unsaturated fats and affordable; moderation in total oil remains essential.",
  },
];

export const DAILY_HEART_CHECKLIST: ChecklistItem[] = [
  {
    id: "chk-salt",
    title_bn: "পাতিল থেকে খাবারে বাড়তি কাঁচা লবণ যোগ করিনি",
    title_en: "Avoided adding extra raw table salt to meals",
    detail_bn: "স্বাদ বাড়াতে লেবুর রস, কাঁচা মরিচ, ধনেপাতা বা রসুন ব্যবহার করুন।",
    detail_en: "Use lemon juice, garlic, coriander, and spices for flavor.",
    category: "salt",
  },
  {
    id: "chk-veg-fruit",
    title_bn: "আজ অন্তত ২ বাটি সবজি/শাক ও ১টি মৌসুমি ফল খেয়েছি",
    title_en: "Ate at least 2 bowls of vegetables/greens and 1 fruit",
    detail_bn: "পটাশিয়াম ও ফাইবার রক্তচাপ ও কোলেস্টেরলের ভারসাম্য রক্ষায় সহায়ক।",
    detail_en: "Potassium and soluble fiber support blood pressure & lipid health.",
    category: "diet",
  },
  {
    id: "chk-no-fried",
    title_bn: "ডুবো তেলে ভাজা খাবার ও চিনিযুক্ত পানীয় এড়িয়ে চলেছি",
    title_en: "Skipped deep-fried snacks and sugary beverages",
    detail_bn: "চায়ে চিনি কমানো এবং কোমল পানীয় বাদ দেওয়া ট্রাইগ্লিসারাইড কমাতে সাহায্য করে।",
    detail_en: "Cutting added sugar helps keep triglycerides in check.",
    category: "diet",
  },
  {
    id: "chk-walk",
    title_bn: "অন্তত ৩০ মিনিট মাঝারি গতিতে হেঁটেছি বা সচল ছিলাম",
    title_en: "Walked briskly or stayed active for 30+ minutes",
    detail_bn: "হৃদ্‌রোগ বা বুক ব্যথা থাকলে ব্যায়াম শুরুর আগে চিকিৎসকের পরামর্শ নিন।",
    detail_en: "Consult a doctor before intense exercise if you have chest pain or known heart disease.",
    category: "movement",
  },
  {
    id: "chk-sleep",
    title_bn: "৭-৮ ঘণ্টা ঘুম ও মানসিক চাপ কমানোর চেষ্টা করেছি",
    title_en: "Prioritized 7-8 hours of sleep and stress management",
    detail_bn: "গভীর শ্বাস-প্রশ্বাসের ব্যায়াম ও পর্যাপ্ত ঘুম রক্তচাপের ওঠানামা কমায়।",
    detail_en: "Deep breathing and regular sleep help reduce stress-driven BP spikes.",
    category: "sleep_stress",
  },
  {
    id: "chk-meds",
    title_bn: "চিকিৎসকের নির্ধারিত নিয়ম মেনে চলেছি (যদি ওষুধ চলে)",
    title_en: "Followed prescribed medical plan (if on medication)",
    detail_bn: "ডায়েট ভালো হলেও চিকিৎসকের পরামর্শ ছাড়া কখনোই প্রেসার বা কোলেস্টেরলের ওষুধ বন্ধ করবেন না।",
    detail_en: "Never stop prescribed BP or cholesterol medication without your doctor's advice.",
    category: "sleep_stress",
  },
];

export const WEEKLY_HEART_MEAL_PLAN = [
  {
    day_bn: "শনিবার",
    day_en: "Saturday",
    breakfast_bn: "২টি লাল আটার রুটি + ১ বাটি সবজি + ১টি সিদ্ধ ডিমের সাদা অংশ/পুরো ডিম",
    breakfast_en: "2 whole wheat rotis + mixed vegetable curry + 1 boiled egg (or 2 whites)",
    lunch_bn: "১ কাপ ভাত + ১ বাটি মসুর ডাল + ১ টুকরা রুই মাছের ঝোল + শসা-টমেটো সালাদ",
    lunch_en: "1 cup rice + masoor dal + 1 piece Rui fish curry + cucumber-tomato salad",
    snack_bn: "১টি পেয়ারা + ১ মুঠো লবণ ছাড়া চিনাবাদাম",
    snack_en: "1 guava + 1 handful unsalted roasted peanuts",
    dinner_bn: "২টি আটার রুটি + পালং শাক + লাউ/পেঁপে তরকারি",
    dinner_en: "2 wheat rotis + spinach (palong shak) + bottle gourd curry",
    est_cost_bdt: 145,
  },
  {
    day_bn: "রবিবার",
    day_en: "Sunday",
    breakfast_bn: "৪ চামচ ওটস + ১টি কলা + আধা কাপ টক দই",
    breakfast_en: "4 tbsp oats + 1 banana + 0.5 cup plain yogurt (tok doi)",
    lunch_bn: "১ কাপ ভাত + ১ বাটি মলা/কাঁচকি মাছের চচ্চড়ি + ঢেঁড়স ভাজি (কম তেলে)",
    lunch_en: "1 cup rice + small fish (mola/kachki) + low-oil okra (dherosh)",
    snack_bn: "সিদ্ধ ছোলা আধা কাপ (শসা, টমেটো ও লেবু দিয়ে)",
    snack_en: "0.5 cup boiled chickpeas with cucumber, tomato & lemon",
    dinner_bn: "১ কাপ ভাত বা ২টি রুটি + মুগ ডাল + পটল/বেগুন তরকারি",
    dinner_en: "1 cup rice or 2 rotis + moong dal + pointed gourd/eggplant curry",
    est_cost_bdt: 155,
  },
  {
    day_bn: "সোমবার",
    day_en: "Monday",
    breakfast_bn: "১ কাপ লাল চিড়া (ভিজানো) + পাকা পেঁপে + ১টি সিদ্ধ ডিম",
    breakfast_en: "1 cup soaked red chira + ripe papaya + 1 boiled egg",
    lunch_bn: "১ কাপ ভাত + তেলাপিয়া মাছ + লাল শাক + ১ বাটি পাতলা ডাল",
    lunch_en: "1 cup rice + tilapia fish + red amaranth (lal shak) + thin dal",
    snack_bn: "১.৫ কাপ লবণ ছাড়া মুড়ি + শসা ও চিনাবাদাম",
    snack_en: "1.5 cups unsalted muri + cucumber & peanuts",
    dinner_bn: "২টি লাল আটার রুটি + চামড়া ছাড়া মুরগির ঝোল + কাঁচা পেঁপে সবজি",
    dinner_en: "2 wheat rotis + skinless chicken curry + green papaya vegetable",
    est_cost_bdt: 150,
  },
  {
    day_bn: "মঙ্গলবার",
    day_en: "Tuesday",
    breakfast_bn: "২টি আটার রুটি + কম তেলে বেগুন/পেঁপে ভাজি + ১ কাপ দুধ চা (চিনি ছাড়া)",
    breakfast_en: "2 wheat rotis + low-oil eggplant/papaya + unsweetened milk tea",
    lunch_bn: "১ কাপ ভাত + কাতলা মাছ + করলা ভাজি + মসুর ডাল",
    lunch_en: "1 cup rice + katla fish + bitter gourd + masoor dal",
    snack_bn: "১টি কলা + ১ মুঠো ভাজা বাদাম",
    snack_en: "1 banana + 1 handful roasted peanuts",
    dinner_bn: "২টি আটার রুটি + মিষ্টি কুমড়া + ১ বাটি টক দই",
    dinner_en: "2 wheat rotis + pumpkin curry + 1 small bowl plain yogurt",
    est_cost_bdt: 148,
  },
  {
    day_bn: "বুধবার",
    day_en: "Wednesday",
    breakfast_bn: "সবজি-ডাল দিয়ে ওটস বা লাল চালের খিচুড়ি (১ বাটি) + শসা",
    breakfast_en: "Vegetable & lentil khichuri (oats or red rice, 1 bowl) + cucumber",
    lunch_bn: "১ কাপ ভাত + রুই/তেলাপিয়া মাছ + কলমি শাক + টমেটো সালাদ",
    lunch_en: "1 cup rice + rui/tilapia fish + kolmi shak + tomato salad",
    snack_bn: "১টি পেয়ারা + ২টি আমলকী",
    snack_en: "1 guava + 2 fresh amla",
    dinner_bn: "২টি রুটি + মসুর ডাল + ঢেঁড়স বা পটল তরকারি",
    dinner_en: "2 wheat rotis + masoor dal + okra/patal curry",
    est_cost_bdt: 140,
  },
  {
    day_bn: "বৃহস্পতিবার",
    day_en: "Thursday",
    breakfast_bn: "২টি রুটি + ১টি সিদ্ধ ডিম + টমেটো ও শসা",
    breakfast_en: "2 wheat rotis + 1 boiled egg + tomato & cucumber",
    lunch_bn: "১ কাপ ভাত + চামড়া ছাড়া মুরগি + লাউ তরকারি + মুগ ডাল",
    lunch_en: "1 cup rice + skinless chicken + bottle gourd + moong dal",
    snack_bn: "আধা কাপ সিদ্ধ ছোলা + ১ গ্লাস লেবু পানি (চিনি ছাড়া)",
    snack_en: "0.5 cup boiled chickpeas + unsweetened lemon water",
    dinner_bn: "২টি রুটি + পালং/লাল শাক + বেগুন পোড়া (কম তেলে)",
    dinner_en: "2 rotis + spinach/red amaranth + low-oil roasted eggplant",
    est_cost_bdt: 152,
  },
  {
    day_bn: "শুক্রবার",
    day_en: "Friday",
    breakfast_bn: "১ কাপ ভেজানো চিড়া + টক দই + পাকা কলা",
    breakfast_en: "1 cup soaked chira + plain yogurt + ripe banana",
    lunch_bn: "১ কাপ ভাত + ছোট মাছ (মলা/কাঁচকি) + মিশ্র সবজি + ডাল",
    lunch_en: "1 cup rice + small fish curry + mixed seasonal vegetables + dal",
    snack_bn: "পাকা পেঁপে ১ বাটি + ১ মুঠো চিনাবাদাম",
    snack_en: "1 bowl ripe papaya + 1 handful peanuts",
    dinner_bn: "২টি লাল আটার রুটি + লাউ/পটল তরকারি + ১ গ্লাস সর তোলা দুধ",
    dinner_en: "2 wheat rotis + bottle gourd/patal curry + 1 glass low-fat milk",
    est_cost_bdt: 150,
  },
];
