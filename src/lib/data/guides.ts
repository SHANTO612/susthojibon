export interface NutritionGuide {
  slug: string;
  title_bn: string;
  title_en: string;
  badge_bn: string;
  badge_en: string;
  summary_bn: string;
  summary_en: string;
  points_bn: string[];
  points_en: string[];
  source_bn: string;
  source_en: string;
}

export const NUTRITION_GUIDES: NutritionGuide[] = [
  {
    slug: "balanced-bd-plate",
    title_bn: "বাঙালির সুষম প্লেট: ভাত কতটুকু খাবেন?",
    title_en: "The Balanced Bangladeshi Plate: Smart Rice Portions",
    badge_bn: "সুষম খাদ্যাভ্যাস",
    badge_en: "Portion Guide",
    summary_bn:
      "ভাত পুরোপুরি বাদ দেওয়ার প্রয়োজন নেই। প্লেটের অর্ধেক সবজি ও শাক, এক-চতুর্থাংশ ভাত বা রুটি এবং এক-চতুর্থাংশ মাছ, ডিম বা ডাল রাখলে ওজন ও রক্তের শর্করা সহজে নিয়ন্ত্রণে রাখা যায়।",
    summary_en:
      "You do not need to eliminate rice. Fill half your plate with vegetables/greens, one-quarter with controlled rice or roti, and one-quarter with fish, egg, chicken, or lentils.",
    points_bn: [
      "দুপুরে ও রাতে ১ থেকে ১.৫ মাঝারি কাপ (১৫০-২০০ গ্রাম) রান্না ভাত বেশিরভাগ প্রাপ্তবয়স্কের জন্য যথেষ্ট।",
      "সাদা চালের বদলে ঢেঁকিছাঁটা বা সেদ্ধ লাল চাল ও লাল আটার রুটি বেশি আঁশ দেয়।",
      "খাবারের শুরুতে শসা-টমেটো সালাদ ও শাক খেলে ভাতের চাহিদা স্বাভাবিকভাবে কমে।",
    ],
    points_en: [
      "1 to 1.5 medium cups (150-200g) of cooked rice per main meal fits most moderate adult energy needs.",
      "Parboiled/red rice and whole wheat roti provide more fiber and micronutrients than polished white rice.",
      "Starting meals with cucumber-tomato salad and leafy greens naturally increases fullness.",
    ],
    source_bn: "WHO সুষম খাদ্য ও হার্ভার্ড হেলদি ইটিং প্লেট অবলম্বনে",
    source_en: "Adapted from WHO Healthy Diet & Harvard Healthy Eating Plate",
  },
  {
    slug: "affordable-protein",
    title_bn: "কম খরচে পরিবারের জন্য মানসম্মত প্রোটিন",
    title_en: "Affordable Daily Protein Sources in Bangladesh",
    badge_bn: "সাশ্রয়ী পুষ্টি",
    badge_en: "Budget Protein",
    summary_bn:
      "প্রতিদিন দামি মাংস বা আমদানি করা সাপ্লিমেন্টের দরকার নেই। ডিম, মসুর ডাল, ছোলা, তেলাপিয়া ও ছোট মাছ মিলিয়ে খুব কম খরচে পূর্ণাঙ্গ প্রোটিন পাওয়া সম্ভব।",
    summary_en:
      "Expensive meats or imported supplements are unnecessary. Combining eggs, lentils, chickpeas, tilapia, and small fish provides complete daily protein on a modest budget.",
    points_bn: [
      "ভাত + মসুর ডাল একসাথে খেলে শরীরের প্রয়োজনীয় অ্যামিনো অ্যাসিডের ঘাটতি পূরণ হয়।",
      "প্রতিদিন ১টি ডিম (~৳১৩) এবং ১ বাটি ডাল (~৳৭) মাত্র ৳২০-এই প্রায় ১৫ গ্রাম প্রোটিন দেয়।",
      "তেলাপিয়া, পাঙাশ (চর্বি বাদে) এবং মলা-কাঁচকি মাছ সাশ্রয়ী মূল্যে উচ্চ প্রোটিন ও ওমেগা-৩ দেয়।",
    ],
    points_en: [
      "Pairing rice with masoor or moong dal creates complementary plant amino acids.",
      "1 boiled egg (~৳13) + 1 bowl dal (~৳7) delivers ~15g quality protein for roughly ৳20.",
      "Tilapia and small fish (mola/kachki) supply lean protein and calcium at budget prices.",
    ],
    source_bn: "INFS/BARC বাংলাদেশ খাদ্য পুষ্টিমান সারণি",
    source_en: "Based on INFS/BARC Food Composition Table for Bangladesh",
  },
  {
    slug: "salt-oil-sugar-control",
    title_bn: "লবণ, তেল ও চিনি নিয়ন্ত্রণের সহজ ঘরোয়া কৌশল",
    title_en: "Simple Kitchen Rules to Cut Excess Salt, Oil & Sugar",
    badge_bn: "হৃদরোগ প্রতিরোধ",
    badge_en: "Cardio Care",
    summary_bn:
      "বাংলাদেশি রান্নায় বাড়তি আলগা লবণ, বেশি তেল ও চায়ে চিনি কমানো গেলে কোনো বাড়তি খরচ ছাড়াই রক্তচাপ ও ট্রাইগ্লিসারাইডের ঝুঁকি কমানো যায়।",
    summary_en:
      "Reducing extra table salt, excess cooking oil, and sweetened tea saves money while helping control blood pressure and triglycerides.",
    points_bn: [
      "খাবার টেবিলে লবণের কৌটা রাখবেন না—ফল বা সালাদে কাঁচা লবণ মেশাবেন না।",
      "জনপ্রতি দিনে ৩-৪ চা চামচের বেশি তেল ব্যবহার না করার চেষ্টা করুন এবং ভাজা তেল বারবার গরম করবেন না।",
      "দিনে ২-৩ কাপ চিনি-ছাড়া বা হালকা রং চা অভ্যাস করুন; কোমল পানীয় এড়িয়ে চলুন।",
    ],
    points_en: [
      "Remove the salt shaker from the dining table and skip raw salt on fruits/salads.",
      "Aim for 3-4 teaspoons of cooking oil per person daily and avoid reusing deep-frying oil.",
      "Switch to unsweetened tea and plain water instead of sugary soft drinks.",
    ],
    source_bn: "WHO সোডিয়াম ও চিনি নির্দেশিকা",
    source_en: "WHO Sodium & Free Sugars Guidelines",
  },
  {
    slug: "seasonal-bd-produce",
    title_bn: "বাংলাদেশের মৌসুমি ফল ও সবজির সর্বোত্তম ব্যবহার",
    title_en: "Making the Most of Seasonal Bangladeshi Produce",
    badge_bn: "মৌসুমি খাদ্য",
    badge_en: "Seasonal Guide",
    summary_bn:
      "মৌসুমি ফল ও সবজি শুধু দামে সস্তাই নয়, বরং সবচেয়ে টাটকা ও পুষ্টিগুণসম্পন্ন। আমদানি করা আপেল-আঙুরের বদলে পেয়ারা, কলা, আমলকী ও পেঁপে অনেক বেশি পুষ্টিকর।",
    summary_en:
      "Seasonal local produce is fresher, cheaper, and nutrient-dense. Local guava, banana, amla, and papaya outperform costly imported apples or grapes in vitamin C and fiber.",
    points_bn: [
      "শীতকালে: পালং শাক, লাল শাক, লাউ, টমেটো, ফুলকপি, গাজর, শিম ও আমলকী।",
      "গ্রীষ্ম ও বর্ষায়: ঢেঁড়স, পটল, ঝিঙে, করলা, কলমি শাক, পুঁই শাক, আম ও জাম।",
      "সারা বছর সাশ্রয়ী: পেয়ারা, পাকা/কাঁচা পেঁপে, কলা, শসা ও মিষ্টি কুমড়া।",
    ],
    points_en: [
      "Winter: Spinach, red amaranth, bottle gourd, tomato, cauliflower, carrot, country beans, amla.",
      "Summer & Monsoon: Okra, pointed gourd, ridge gourd, bitter gourd, kolmi shak, Malabar spinach, mango.",
      "Year-round staples: Guava, papaya, banana, cucumber, and sweet pumpkin.",
    ],
    source_bn: "FAO ও জাতীয় পুষ্টি নির্দেশিকা",
    source_en: "FAO & National Dietary Guidelines Principles",
  },
];
