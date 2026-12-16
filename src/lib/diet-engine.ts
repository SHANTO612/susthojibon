import { BANGLADESHI_FOODS, type FoodItem } from "./data/foods";

export type DietGoal =
  | "balanced"
  | "weight_loss"
  | "heart_bp"
  | "cholesterol_control"
  | "diabetes_friendly";

export type MealSlotKey =
  | "breakfast"
  | "mid_morning"
  | "lunch"
  | "evening_snack"
  | "dinner";

export interface PlannedMealItem {
  foodId: string;
  name_bn: string;
  name_en: string;
  portion_bn: string;
  portion_en: string;
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  fiber_g: number;
  sodium_mg: number;
  cost_bdt: number;
  alternatives_bn: string;
  alternatives_en: string;
}

export interface PlannedMealSlot {
  slot: MealSlotKey;
  title_bn: string;
  title_en: string;
  time_bn: string;
  time_en: string;
  items: PlannedMealItem[];
  slotCalories: number;
  slotCostBdt: number;
}

export interface DailyDietPlan {
  budgetBdt: number;
  goal: DietGoal;
  dateDhaka: string;
  variation: number;
  meals: PlannedMealSlot[];
  totalCalories: number;
  totalProteinG: number;
  totalCarbsG: number;
  totalFatG: number;
  totalFiberG: number;
  totalSodiumMg: number;
  totalCostBdt: number;
  targetCalories?: number;
  bmiInfo?: {
    bmi: number;
    category_bn: string;
    category_en: string;
    tdee: number;
  };
  seasonalTips_bn: string[];
  seasonalTips_en: string[];
  medicalCaution_bn?: string;
  medicalCaution_en?: string;
}

export interface ProfileInput {
  age?: number;
  gender?: string;
  height_cm?: number;
  weight_kg?: number;
  activity_level?: "sedentary" | "light" | "moderate" | "active";
  food_preferences?: "all" | "fish_only" | "vegetarian";
  food_allergies?: string[];
  daily_budget_bdt?: number;
  health_goals?: DietGoal;
  bp_status?: "normal" | "elevated" | "high" | "unknown";
  cholesterol_status?: "normal" | "borderline" | "high" | "unknown";
  diabetes_status?: "none" | "prediabetes" | "diabetes" | "unknown";
}

function getFood(id: string, pool: FoodItem[]): FoodItem | undefined {
  return pool.find((f) => f.id === id);
}

function toPlannedItem(food: FoodItem, multiplier = 1): PlannedMealItem {
  const round1 = (v: number) => Math.round(v * 10) / 10;
  const portionPrefixBn = multiplier === 1 ? "" : `${multiplier}× `;
  const portionPrefixEn = multiplier === 1 ? "" : `${multiplier}× `;
  return {
    foodId: food.id,
    name_bn: food.name_bn,
    name_en: food.name_en,
    portion_bn: `${portionPrefixBn}${food.serving_label_bn}`,
    portion_en: `${portionPrefixEn}${food.serving_label_en}`,
    calories: Math.round(food.calories * multiplier),
    protein_g: round1(food.protein_g * multiplier),
    carbs_g: round1(food.carbs_g * multiplier),
    fat_g: round1(food.fat_g * multiplier),
    fiber_g: round1(food.fiber_g * multiplier),
    sodium_mg: Math.round(food.sodium_mg * multiplier),
    cost_bdt: Math.round(food.estimated_cost_bdt * multiplier),
    alternatives_bn: food.alternatives_bn,
    alternatives_en: food.alternatives_en,
  };
}

export function calculateBmiAndTdee(profile: ProfileInput) {
  if (!profile.height_cm || !profile.weight_kg || profile.height_cm < 90 || profile.weight_kg < 25) {
    return undefined;
  }
  const heightM = profile.height_cm / 100;
  const bmi = Math.round((profile.weight_kg / (heightM * heightM)) * 10) / 10;
  let category_bn = "স্বাভাবিক ওজন";
  let category_en = "Normal Weight";
  if (bmi < 18.5) {
    category_bn = "কম ওজন";
    category_en = "Underweight";
  } else if (bmi >= 23 && bmi < 27.5) {
    category_bn = "অতিরিক্ত ওজন (দক্ষিণ এশীয় মানদণ্ড)";
    category_en = "Overweight (South Asian cutoff)";
  } else if (bmi >= 27.5) {
    category_bn = "স্থূলতা (সতর্কতা)";
    category_en = "Obesity Range";
  }

  const age = profile.age && profile.age > 10 ? profile.age : 30;
  const genderOffset = profile.gender === "female" ? -161 : 5;
  const bmr = 10 * profile.weight_kg + 6.25 * profile.height_cm - 5 * age + genderOffset;
  const activityMultipliers: Record<string, number> = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
  };
  const mult = activityMultipliers[profile.activity_level || "light"] || 1.375;
  const tdee = Math.round(bmr * mult);

  return { bmi, category_bn, category_en, tdee };
}

export function getDhakaDateAndDayIndex(): { dateDhaka: string; dayIndex: number } {
  const dateDhaka = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Dhaka",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
  const [y, m, d] = dateDhaka.split("-").map(Number);
  const dayIndex = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return { dateDhaka, dayIndex };
}

function rotateIds(ids: string[], offset: number): string[] {
  if (ids.length <= 1) return ids;
  const shift = ((offset % ids.length) + ids.length) % ids.length;
  if (shift === 0) return ids;
  return [...ids.slice(shift), ...ids.slice(0, shift)];
}

export function generateBangladeshiDietPlan(
  budgetBdtInput: number,
  goalInput: DietGoal = "balanced",
  profile?: ProfileInput,
  foodPool: FoodItem[] = BANGLADESHI_FOODS,
  variationOverride?: number
): DailyDietPlan {
  const { dateDhaka, dayIndex } = getDhakaDateAndDayIndex();
  const variation = typeof variationOverride === "number" ? variationOverride : dayIndex;
  const budget = Math.max(90, Math.min(400, Math.round(budgetBdtInput || 150)));
  const allergies = new Set((profile?.food_allergies ?? []).map((a) => a.toLowerCase()));
  const pref = profile?.food_preferences ?? "all";

  let effectiveGoal = goalInput;
  if (profile?.bp_status === "high" || profile?.bp_status === "elevated") {
    effectiveGoal = "heart_bp";
  } else if (profile?.cholesterol_status === "high" || profile?.cholesterol_status === "borderline") {
    effectiveGoal = "cholesterol_control";
  } else if (profile?.diabetes_status === "diabetes" || profile?.diabetes_status === "prediabetes") {
    effectiveGoal = "diabetes_friendly";
  }

  const pickAllowed = (preferredIds: string[], fallbackId: string): FoodItem => {
    for (const id of preferredIds) {
      const f = getFood(id, foodPool);
      if (!f) continue;
      if (pref === "vegetarian" && (f.category === "protein_fish" || f.category === "protein_egg_meat")) {
        continue;
      }
      if (pref === "fish_only" && f.id === "food-chicken-lean") continue;
      if (allergies.has("egg") && f.id === "food-egg-boiled") continue;
      if (allergies.has("fish") && f.category === "protein_fish") continue;
      if (allergies.has("peanut") && f.id === "food-nuts-peanut") continue;
      if (allergies.has("dairy") && f.category === "dairy") continue;
      return f;
    }
    return getFood(fallbackId, foodPool) || foodPool[0];
  };

  // Tier selection by budget
  const isVeryLowBudget = budget <= 115;
  const isHighBudget = budget >= 200;
  const isPremiumBudget = budget >= 250;

  // 1. Breakfast
  const breakfastItems: PlannedMealItem[] = [];
  if (effectiveGoal === "cholesterol_control" && budget >= 150) {
    breakfastItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(["food-oats", "food-roti-wholewheat", "food-chhatu", "food-chira"], variation),
          "food-roti-wholewheat"
        )
      )
    );
  } else if (isVeryLowBudget) {
    breakfastItems.push(
      toPlannedItem(
        pickAllowed(rotateIds(["food-roti-wholewheat", "food-chira", "food-chhatu"], variation), "food-roti-wholewheat")
      )
    );
  } else {
    breakfastItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(["food-roti-wholewheat", "food-chira", "food-khichuri-veg", "food-chhatu"], variation),
          "food-roti-wholewheat"
        )
      )
    );
  }
  breakfastItems.push(
    toPlannedItem(
      pickAllowed(
        effectiveGoal === "cholesterol_control" && budget >= 200
          ? rotateIds(["food-egg-white", "food-chola-boiled", "food-masoor-dal"], variation)
          : rotateIds(["food-egg-boiled", "food-chola-boiled"], variation),
        "food-masoor-dal"
      )
    )
  );
  breakfastItems.push(
    toPlannedItem(
      pickAllowed(
        rotateIds(["food-veg-papaya", "food-veg-lau", "food-veg-jhinge", "food-veg-chichinga"], variation),
        "food-veg-papaya"
      )
    )
  );

  // 2. Mid-morning snack
  const midMorningItems: PlannedMealItem[] = [];
  midMorningItems.push(
    toPlannedItem(
      pickAllowed(
        isVeryLowBudget
          ? rotateIds(["food-fruit-banana", "food-fruit-amla", "food-fruit-boroi", "food-fruit-tormuj"], variation)
          : effectiveGoal === "diabetes_friendly"
          ? rotateIds(
              ["food-fruit-guava", "food-fruit-amla", "food-fruit-jam", "food-fruit-boroi", "food-veg-cucumber"],
              variation
            )
          : rotateIds(
              [
                "food-fruit-guava",
                "food-fruit-banana",
                "food-fruit-papaya",
                "food-fruit-boroi",
                "food-fruit-tormuj",
                "food-fruit-orange",
                "food-fruit-jam",
              ],
              variation
            ),
        "food-fruit-guava"
      )
    )
  );
  if (budget >= 180) {
    midMorningItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(["food-nuts-peanut", "food-seeds-flax-sesame", "food-chola-boiled"], variation),
          "food-chola-boiled"
        )
      )
    );
  }

  // 3. Lunch
  const lunchItems: PlannedMealItem[] = [];
  const riceMultiplier = effectiveGoal === "weight_loss" || effectiveGoal === "diabetes_friendly" ? 1 : isHighBudget ? 1.5 : 1;
  lunchItems.push(toPlannedItem(pickAllowed(["food-rice-parboiled"], "food-rice-parboiled"), riceMultiplier));

  if (isVeryLowBudget) {
    lunchItems.push(
      toPlannedItem(
        pickAllowed(rotateIds(["food-masoor-dal", "food-moong-dal", "food-motor-dal"], variation), "food-masoor-dal")
      )
    );
  } else {
    lunchItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(["food-masoor-dal", "food-moong-dal", "food-chana-dal", "food-mashkalai-dal"], variation),
          "food-masoor-dal"
        )
      )
    );
  }

  if (!isVeryLowBudget && isHighBudget) {
    lunchItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(
            ["food-fish-rui", "food-fish-small", "food-fish-katla", "food-fish-mrigel", "food-fish-shing", "food-fish-koi"],
            variation
          ),
          "food-chola-boiled"
        )
      )
    );
  } else if (!isVeryLowBudget) {
    lunchItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(["food-fish-tilapia", "food-fish-small", "food-fish-puti", "food-fish-taki"], variation),
          "food-chola-boiled"
        )
      )
    );
  }

  lunchItems.push(
    toPlannedItem(
      pickAllowed(
        isVeryLowBudget
          ? rotateIds(
              ["food-shak-kolmi", "food-shak-lal", "food-shak-pat", "food-shak-data", "food-shak-kochu", "food-shak-mula"],
              variation
            )
          : effectiveGoal === "heart_bp" || effectiveGoal === "cholesterol_control"
          ? rotateIds(
              [
                "food-shak-palong",
                "food-shak-lal",
                "food-shak-pui",
                "food-shak-pat",
                "food-shak-kochu",
                "food-shak-sojne",
                "food-shak-helencha",
              ],
              variation
            )
          : rotateIds(
              [
                "food-shak-lal",
                "food-shak-kolmi",
                "food-shak-palong",
                "food-shak-pui",
                "food-shak-pat",
                "food-shak-data",
                "food-shak-lau",
                "food-shak-kumra",
                "food-shak-helencha",
                "food-shak-mula",
              ],
              variation
            ),
        "food-shak-lal"
      )
    )
  );
  lunchItems.push(
    toPlannedItem(
      pickAllowed(rotateIds(["food-veg-cucumber", "food-veg-tomato", "food-veg-gajor"], variation), "food-veg-cucumber")
    )
  );

  // 4. Evening Snack
  const eveningItems: PlannedMealItem[] = [];
  if (isVeryLowBudget) {
    eveningItems.push(toPlannedItem(pickAllowed(["food-muri"], "food-muri")));
    eveningItems.push(
      toPlannedItem(
        pickAllowed(rotateIds(["food-veg-cucumber", "food-veg-tomato", "food-veg-gajor"], variation), "food-veg-cucumber")
      )
    );
  } else if (budget >= 200) {
    eveningItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(["food-chola-boiled", "food-tok-doi", "food-bhutta-boiled", "food-muri"], variation),
          "food-muri"
        )
      )
    );
    eveningItems.push(
      toPlannedItem(
        pickAllowed(rotateIds(["food-veg-tomato", "food-veg-cucumber", "food-fiber-isabgol"], variation), "food-veg-cucumber")
      )
    );
  } else {
    eveningItems.push(
      toPlannedItem(pickAllowed(rotateIds(["food-muri", "food-chola-boiled", "food-bhutta-boiled"], variation), "food-muri"))
    );
    eveningItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(["food-nuts-peanut", "food-seeds-flax-sesame", "food-veg-cucumber"], variation),
          "food-veg-cucumber"
        )
      )
    );
  }

  // 5. Dinner
  const dinnerItems: PlannedMealItem[] = [];
  dinnerItems.push(
    toPlannedItem(
      pickAllowed(["food-roti-wholewheat", "food-rice-parboiled"], "food-roti-wholewheat")
    )
  );
  dinnerItems.push(
    toPlannedItem(
      pickAllowed(
        isVeryLowBudget
          ? rotateIds(
              ["food-veg-lau", "food-veg-papaya", "food-veg-kumra", "food-veg-badhakopi", "food-veg-chichinga"],
              variation + 1
            )
          : rotateIds(
              [
                "food-veg-dherosh",
                "food-veg-lau",
                "food-veg-begun",
                "food-veg-kumra",
                "food-veg-patal",
                "food-veg-jhinge",
                "food-veg-shim",
                "food-veg-borboti",
                "food-veg-fulkopi",
                "food-veg-badhakopi",
                "food-veg-korola",
                "food-veg-kachkola",
                "food-veg-sojne-data",
              ],
              variation + 1
            ),
        "food-veg-lau"
      )
    )
  );

  if (budget >= 200) {
    dinnerItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(
            ["food-chicken-lean", "food-fish-tilapia", "food-fish-taki", "food-chhana-homemade", "food-moong-dal"],
            variation
          ),
          "food-moong-dal"
        )
      )
    );
  } else {
    dinnerItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(["food-masoor-dal", "food-moong-dal", "food-chana-dal", "food-mashkalai-dal"], variation + 1),
          "food-masoor-dal"
        )
      )
    );
  }

  if (isPremiumBudget) {
    dinnerItems.push(
      toPlannedItem(
        pickAllowed(
          rotateIds(["food-tok-doi", "food-milk-lowfat", "food-fruit-papaya", "food-fiber-isabgol"], variation),
          "food-fruit-papaya"
        )
      )
    );
    dinnerItems.push(
      toPlannedItem(
        pickAllowed(rotateIds(["food-fruit-papaya", "food-fruit-guava", "food-fruit-orange"], variation), "food-fruit-guava")
      )
    );
  } else if (budget >= 160) {
    dinnerItems.push(
      toPlannedItem(pickAllowed(rotateIds(["food-oil-mustard", "food-oil-ricebran"], variation), "food-oil-mustard"), 2)
    );
  }

  const slotMeta: Array<{
    slot: MealSlotKey;
    title_bn: string;
    title_en: string;
    time_bn: string;
    time_en: string;
    items: PlannedMealItem[];
  }> = [
    {
      slot: "breakfast",
      title_bn: "সকালের নাশতা",
      title_en: "Breakfast",
      time_bn: "সকাল ৭:৩০ - ৮:৩০",
      time_en: "7:30 AM - 8:30 AM",
      items: breakfastItems,
    },
    {
      slot: "mid_morning",
      title_bn: "বেলার হালকা নাশতা",
      title_en: "Mid-Morning Snack",
      time_bn: "সকাল ১১:০০",
      time_en: "11:00 AM",
      items: midMorningItems,
    },
    {
      slot: "lunch",
      title_bn: "দুপুরের খাবার",
      title_en: "Lunch",
      time_bn: "দুপুর ১:৩০ - ২:৩০",
      time_en: "1:30 PM - 2:30 PM",
      items: lunchItems,
    },
    {
      slot: "evening_snack",
      title_bn: "বিকেলের নাশতা",
      title_en: "Evening Snack",
      time_bn: "বিকাল ৫:০০ - ৫:৩০",
      time_en: "5:00 PM - 5:30 PM",
      items: eveningItems,
    },
    {
      slot: "dinner",
      title_bn: "রাতের খাবার",
      title_en: "Dinner",
      time_bn: "রাত ৮:৩০ - ৯:৩০",
      time_en: "8:30 PM - 9:30 PM",
      items: dinnerItems,
    },
  ];

  const meals: PlannedMealSlot[] = slotMeta.map((s) => ({
    ...s,
    slotCalories: s.items.reduce((acc, i) => acc + i.calories, 0),
    slotCostBdt: s.items.reduce((acc, i) => acc + i.cost_bdt, 0),
  }));

  const allItems = meals.flatMap((m) => m.items);
  const round1 = (v: number) => Math.round(v * 10) / 10;

  const bmiInfo = profile ? calculateBmiAndTdee(profile) : undefined;
  let targetCalories = bmiInfo?.tdee;
  if (targetCalories && effectiveGoal === "weight_loss") {
    targetCalories = Math.max(1300, targetCalories - 400);
  }

  let medicalCaution_bn: string | undefined;
  let medicalCaution_en: string | undefined;
  if (
    profile?.bp_status === "high" ||
    profile?.cholesterol_status === "high" ||
    profile?.diabetes_status === "diabetes"
  ) {
    medicalCaution_bn =
      "সতর্কতা: আপনার স্বাস্থ্য তথ্যে উচ্চ রক্তচাপ, কোলেস্টেরল বা ডায়াবেটিসের উল্লেখ রয়েছে। এই খাদ্যতালিকা কেবল সাধারণ পুষ্টি-শিক্ষার জন্য—আপনার ব্যক্তিগত রোগের অবস্থা অনুযায়ী পুষ্টিবিদ বা চিকিৎসকের পরামর্শ নিন এবং নির্ধারিত ওষুধ কখনোই বন্ধ করবেন না।";
    medicalCaution_en =
      "Safety Note: You indicated blood pressure, cholesterol, or diabetes concerns. This plan is educational general nutrition guidance only—consult your physician or registered dietitian for clinical targets and never discontinue prescribed medication.";
  }

  return {
    budgetBdt: budget,
    goal: effectiveGoal,
    dateDhaka,
    variation,
    meals,
    totalCalories: allItems.reduce((a, i) => a + i.calories, 0),
    totalProteinG: round1(allItems.reduce((a, i) => a + i.protein_g, 0)),
    totalCarbsG: round1(allItems.reduce((a, i) => a + i.carbs_g, 0)),
    totalFatG: round1(allItems.reduce((a, i) => a + i.fat_g, 0)),
    totalFiberG: round1(allItems.reduce((a, i) => a + i.fiber_g, 0)),
    totalSodiumMg: allItems.reduce((a, i) => a + i.sodium_mg, 0),
    totalCostBdt: allItems.reduce((a, i) => a + i.cost_bdt, 0),
    targetCalories,
    bmiInfo,
    seasonalTips_bn: [
      "বর্তমান মৌসুমে লাউ, পালং শাক, লাল শাক, টমেটো, শসা ও পেয়ারা তুলনামূলক সস্তা ও পুষ্টিগুণে ভরপুর।",
      "দামি আমদানি করা ফলের বদলে দেশি পেয়ারা, পাকা পেঁপে, কলা ও আমলকী বেছে নিন।",
      "ভোজ্যতেল দিনে জনপ্রতি ৩-৪ চা চামচের মধ্যে সীমাবদ্ধ রাখুন এবং ভাত মাপ অনুযায়ী খান।",
    ],
    seasonalTips_en: [
      "Bottle gourd, spinach, red amaranth, tomato, cucumber, and guava offer the best nutrition per taka.",
      "Choose local guava, papaya, banana, and amla over expensive imported fruits.",
      "Limit cooking oil to 3-4 teaspoons per person daily and keep cooked rice portions measured.",
    ],
    medicalCaution_bn,
    medicalCaution_en,
  };
}
