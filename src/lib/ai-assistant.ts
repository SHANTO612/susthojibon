import { getRuntimeEnv } from "./env";

export interface AssistantResponse {
  reply: string;
  provider: "gemini" | "groq" | "verified-fallback";
  language: "bn" | "en";
  references: Array<{ title: string; url: string }>;
}

const SAFETY_SYSTEM_PROMPT = `You are SusthoJibon (সুস্থ জীবন) AI Nutrition Assistant, designed for middle-class families in Bangladesh.
Rules:
1. Respond in the exact language of the user's question (Bengali if written in Bengali or asked in Bengali; English if written in English).
2. Recommend affordable, locally available Bangladeshi foods (rice in controlled portions, whole wheat roti, masoor/moong dal, rui/tilapia/mola small fish, eggs, guava, papaya, banana, palong/lal shak, okra/dherosh, bottle gourd, roasted peanuts). Never insist on expensive imported foods.
3. Explain nutritional benefits simply and practically.
4. Provide trustworthy public health references (WHO, NHLBI DASH, AHA, NHS, CDC, or BARC/INFS Bangladesh Food Composition concepts).
5. Clearly communicate uncertainty where evidence varies.
6. STRICT MEDICAL SAFETY: NEVER diagnose any disease. NEVER prescribe medication. NEVER tell anyone to stop or alter prescribed medication. NEVER claim any food or herbal remedy cures hypertension, diabetes, or high cholesterol. If the user describes chest pain, severe shortness of breath, fainting, or stroke-like numbness/weakness, advise immediate emergency medical care (e.g., calling 999 in Bangladesh or going to the nearest emergency hospital).`;

function detectLanguage(text: string): "bn" | "en" {
  return /[\u0980-\u09FF]/.test(text) ? "bn" : "en";
}

function buildFallbackResponse(question: string, lang: "bn" | "en"): AssistantResponse {
  const q = question.toLowerCase();

  // Emergency symptom detection first
  if (
    /(chest pain|shortness of breath|stroke|faint|বুক ব্যথা|বুকে চাপ|শ্বাসকষ্ট|অজ্ঞান|মুখ বাঁকা|অবশ)/.test(
      q
    )
  ) {
    return {
      provider: "verified-fallback",
      language: lang,
      references: [
        { title: "WHO Cardiovascular Risk Information", url: "https://www.who.int/health-topics/cardiovascular-diseases" },
      ],
      reply:
        lang === "bn"
          ? "⚠️ জরুরি সতর্কতা: বুকে ব্যথা বা চাপ, তীব্র শ্বাসকষ্ট, হঠাৎ মাথা ঘোরা, অজ্ঞান হয়ে যাওয়া বা শরীরের এক পাশ অবশ হওয়ার মতো লক্ষণ দেখা দিলে দেরি না করে অবিলম্বে নিকটস্থ হাসপাতালের জরুরি বিভাগে যান অথবা বাংলাদেশে জরুরি সেবা ৯৯৯-এ কল করুন। খাদ্য বা ঘরোয়া কোনো উপায় জরুরি অবস্থার চিকিৎসা নয়।"
          : "⚠️ Urgent Warning: If you or someone nearby has chest pain/pressure, severe shortness of breath, sudden severe headache, fainting, or one-sided numbness/weakness, seek emergency hospital care immediately or call 999 in Bangladesh. Diet or home remedies cannot treat medical emergencies.",
    };
  }

  // 1. Rice & weight gain ("ভাত খেলে কি ওজন বাড়ে?")
  if (/(ভাত|rice|ওজন|weight|মোটা|fat)/.test(q)) {
    return {
      provider: "verified-fallback",
      language: lang,
      references: [
        { title: "WHO Healthy Diet Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
        { title: "NHS Carbohydrates & Weight Guidance", url: "https://www.nhs.uk/live-well/healthy-weight/" },
      ],
      reply:
        lang === "bn"
          ? "ভাত নিজে থেকেই ওজন বাড়ায় না—ওজন বাড়ে যখন আমরা প্রতিদিনের প্রয়োজনের চেয়ে বেশি ক্যালোরি গ্রহণ করি। বাংলাদেশে অনেকেই একসাথে অনেক বেশি সাদা ভাত খান এবং সাথে সবজি ও প্রোটিন কম থাকে, যা ওজন বাড়াতে পারে।\n\nসহজ সমাধান:\n• দুপুরে ১ থেকে ১.৫ মাঝারি কাপ (১৫০-২০০ গ্রাম) ভাত রাখুন।\n• প্লেটের অর্ধেক শসা, টমেটো, লাউ, পেঁপে বা শাকসবজি দিয়ে ভরান।\n• সাথে ১ বাটি মসুর ডাল ও ১ টুকরা মাছ বা ডিম রাখুন যেন পেট ভরা থাকে।\n• সম্ভব হলে ঢেঁকিছাঁটা বা সেদ্ধ লাল চাল অথবা রাতে ২টি লাল আটার রুটি বেছে নিন।\n\n(সাধারণ পুষ্টি তথ্য; ব্যক্তিগত ক্যালোরি চাহিদা বয়স ও পরিশ্রমের ওপর নির্ভর করে।)"
          : "Rice itself does not cause weight gain—weight increases when total daily calories consistently exceed what your body uses. Eating oversized servings of polished white rice with little fiber or protein can raise calorie intake.\n\nPractical Bangladeshi approach:\n• Keep cooked rice to 1–1.5 medium cups (150–200g) per meal.\n• Fill half your plate with vegetables/greens (lau, spinach, cucumber, okra).\n• Pair with 1 bowl of masoor dal and fish or egg so you stay full longer.\n• Prefer parboiled/red rice or whole wheat roti at dinner.",
    };
  }

  // 2. Cholesterol on a budget ("কম খরচে কোলেস্টেরল কমানোর জন্য কী খাব?")
  if (/(কোলেস্টেরল|cholesterol|ldl|hdl|triglyceride|চর্বি)/.test(q)) {
    return {
      provider: "verified-fallback",
      language: lang,
      references: [
        { title: "Harvard Health: Foods That Lower Cholesterol", url: "https://www.health.harvard.edu/heart-health/11-foods-that-lower-cholesterol" },
        { title: "CDC Cholesterol Prevention Guidance", url: "https://www.cdc.gov/cholesterol/about/index.html" },
      ],
      reply:
        lang === "bn"
          ? "কম খরচে রক্তের কোলেস্টেরল (বিশেষ করে LDL) ব্যবস্থাপনায় সাহায্য করে এমন সহজলভ্য বাংলাদেশি খাবার:\n• দ্রবণীয় আঁশ (Soluble Fiber): ঢেঁড়স, বেগুন, মসুর/মুগ ডাল, পেয়ারা, ওটস ও ইসবগুলের ভুসি। গবেষণায় দেখা গেছে দ্রবণীয় আঁশ পরিপাকতন্ত্রে কোলেস্টেরল শোষণে বাধা দেয়।\n• সাশ্রয়ী মাছ: মলা, কাঁচকি, রুই ও তেলাপিয়া মাছে উপকারী ফ্যাটি অ্যাসিড থাকে।\n• স্বাস্থ্যকর ফ্যাট: ডুবো তেলে ভাজা খাবার ও ডালডার বদলে অল্প সরিষার তেল (দিনে ৩-৪ চা চামচ) এবং ১ মুঠো লবণ ছাড়া ভাজা চিনাবাদাম।\n• যা কমাবেন: শিঙাড়া-পুরি, বারবার ব্যবহৃত ভাজা তেল, চর্বিযুক্ত গরুর মাংস ও চিনিযুক্ত পানীয়।\n\n⚠️ গুরুত্বপূর্ণ: কেবল খাদ্য পরিবর্তনে সবার কোলেস্টেরল স্বাভাবিক নাও হতে পারে। ডাক্তার ওষুধ দিয়ে থাকলে পরামর্শ ছাড়া কখনোই বন্ধ করবেন না।"
          : "Affordable Bangladeshi foods that help support lower LDL cholesterol:\n• Soluble fiber sources: Okra (dherosh), eggplant (begun), masoor/moong dal, guava, oats, and psyllium husk (isabgol)—soluble fiber helps bind bile acids.\n• Lean local fish: Small fish (mola/kachki), rui, and tilapia provide heart-friendly protein and omega-3s.\n• Healthy fats: Replace deep-fried street snacks and dalda with small amounts of mustard oil and a handful of unsalted roasted peanuts.\n• Limit: Reused frying oil, fatty red meat, organ meats, and sugary tea/drinks.\n\n⚠️ Medical note: Diet alone may not normalize cholesterol for everyone—never stop prescribed cholesterol medication without consulting your physician.",
    };
  }

  // 3. Healthy Breakfast ("সকালে নাশতায় কী খাওয়া ভালো?")
  if (/(সকাল|নাশতা|breakfast|morning)/.test(q)) {
    return {
      provider: "verified-fallback",
      language: lang,
      references: [
        { title: "NHS Healthy Breakfast Ideas", url: "https://www.nhs.uk/live-well/eat-well/how-to-eat-a-balanced-diet/eight-tips-for-healthy-eating/" },
      ],
      reply:
        lang === "bn"
          ? "সকালের নাশতায় কম খরচে তিনটি দারুণ বাংলাদেশি স্বাস্থ্যকর বিকল্প:\n১) ২টি লাল আটার রুটি + ১ বাটি সবজি (পেঁপে/লাউ) + ১টি সিদ্ধ ডিম (~৳২৮)।\n২) ১ কাপ ভেজানো লাল চিড়া + আধা কাপ টক দই + ১টি সাগর কলা (~৳৩২)।\n৩) ৪ টেবিল চামচ ওটস বা সবজি-ডালের খিচুড়ি + শসা-টমেটো সালাদ (~৳২৫)।\n\nপরোটা, হালুয়া বা অতিরিক্ত চিনিযুক্ত চা-বিস্কুটের চেয়ে এই খাবারগুলো দীর্ঘক্ষণ শক্তি দেয় এবং রক্তের শর্করা স্থিতিশীল রাখে।"
          : "Three affordable, balanced Bangladeshi breakfast options:\n1) 2 whole wheat rotis + 1 bowl vegetable curry (papaya/bottle gourd) + 1 boiled egg (~৳28).\n2) 1 cup soaked red chira + 0.5 cup plain tok doi + 1 banana (~৳32).\n3) 4 tbsp oats or vegetable-lentil khichuri + cucumber salad (~৳25).\n\nThese provide fiber and protein without the excess saturated fat and sugar of oily parathas or sweet biscuits.",
    };
  }

  // 4. Daily Salt & Blood Pressure ("প্রতিদিন কতটুকু লবণ খাওয়া উচিত?" / BP)
  if (/(লবণ|salt|sodium|রক্তচাপ|প্রেসার|blood pressure|hypertension|bp)/.test(q)) {
    return {
      provider: "verified-fallback",
      language: lang,
      references: [
        { title: "WHO Salt Reduction Guideline", url: "https://www.who.int/news-room/fact-sheets/detail/salt-reduction" },
        { title: "NIH NHLBI DASH Eating Plan", url: "https://www.nhlbi.nih.gov/education/dash-eating-plan" },
      ],
      reply:
        lang === "bn"
          ? "বিশ্ব স্বাস্থ্য সংস্থার (WHO) নির্দেশনা অনুযায়ী একজন প্রাপ্তবয়স্কের প্রতিদিন ২,০০০ মি.গ্রা.-এর কম সোডিয়াম, অর্থাৎ সর্বোচ্চ ৫ গ্রাম বা প্রায় ১ চা চামচের কম লবণ খাওয়া উচিত।\n\nবাংলাদেশি পরিবারে লবণ কমানোর সহজ উপায়:\n• খাবারের পাতে কাঁচা বা আলগা লবণ নেওয়া বন্ধ করুন।\n• শসা, পেয়ারা বা সালাদে বিট লবণ/আচার এড়িয়ে লেবুর রস ও কাঁচা মরিচ দিন।\n• উচ্চ রক্তচাপ নিয়ন্ত্রণে DASH নীতি অনুযায়ী পটাশিয়ামসমৃদ্ধ খাবার যেমন কলা, পালং শাক, লাল শাক, ডাল ও টক দই রাখুন।\n\n⚠️ সতর্কতা: কোনো খাবার বা রসুন/লেবু উচ্চ রক্তচাপ 'নিরাময়' করে না। প্রেসারের ওষুধ নিয়মিত চালিয়ে যান এবং চিকিৎসকের পরামর্শ নিন।"
          : "According to WHO guidelines, adults should consume less than 2,000 mg of sodium—under 5 grams (about 1 teaspoon) of total salt—per day.\n\nPractical tips for Bangladeshi kitchens:\n• Remove extra table salt from meals and avoid adding salt to fruits or salads.\n• Cut back on pickles (achar), salty sauces, and packaged chips.\n• Support DASH balance with potassium-rich local foods: banana, spinach, red amaranth, lentils, and plain yogurt.\n\n⚠️ Medical safety: No food cures hypertension. Keep taking prescribed blood pressure medication and follow up with your doctor.",
    };
  }

  // 5. High-fiber Bangladeshi foods ("বাংলাদেশে সহজে পাওয়া যায় এমন ফাইবারযুক্ত খাবার কী কী?")
  if (/(ফাইবার|আঁশ|fiber|fibre|কোষ্ঠকাঠিন্য)/.test(q)) {
    return {
      provider: "verified-fallback",
      language: lang,
      references: [
        { title: "WHO Fruit, Vegetable & Fiber Guidance", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
      ],
      reply:
        lang === "bn"
          ? "বাংলাদেশে কম খরচে পাওয়া যায় এমন সেরা ফাইবারযুক্ত খাবারগুলো হলো:\n• ফল: পেয়ারা (প্রতিটিতে প্রায় ৬ গ্রাম ফাইবার!), আমলকী, পাকা পেঁপে ও কলা।\n• ডাল ও শস্য: মসুর ডাল, মুগ ডাল, সিদ্ধ ছোলা, লাল আটার রুটি ও ওটস।\n• সবজি ও শাক: ঢেঁড়স, বেগুন, পটল, শিম, পালং শাক, লাল শাক ও কলমি শাক।\n• বাড়তি সাশ্রয়ী উৎস: ইসবগুলের ভুসি (পানির সাথে) ও ভাজা চিনাবাদাম।\n\nপ্রতিদিন ২৫-৩০ গ্রাম ফাইবার এবং পর্যাপ্ত পানি হজম, কোলেস্টেরল ও রক্তের শর্করা নিয়ন্ত্রণে সহায়তা করে।"
          : "Top affordable high-fiber foods widely available in Bangladesh:\n• Fruits: Guava (~6g fiber per fruit!), amla, ripe papaya, and banana.\n• Pulses & grains: Masoor dal, moong dal, boiled chickpeas (chola), whole wheat roti, and oats.\n• Vegetables & greens: Okra (dherosh), eggplant, pointed gourd, country beans, spinach, and red amaranth.\n• Extra budget booster: Isabgol (psyllium husk) and roasted peanuts.\n\nAiming for fiber from whole foods alongside plenty of water supports digestion, cholesterol, and blood glucose stability.",
    };
  }

  // General nutrition fallback
  return {
    provider: "verified-fallback",
    language: lang,
    references: [
      { title: "WHO Healthy Diet Fact Sheet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
      { title: "NIH DASH Dietary Guidelines", url: "https://www.nhlbi.nih.gov/education/dash-eating-plan" },
    ],
    reply:
      lang === "bn"
        ? `আপনার প্রশ্নটি ("${question.slice(0, 80)}") সম্পর্কে সাধারণ ও প্রমাণভিত্তিক বাংলাদেশি পুষ্টি পরামর্শ:\n• সুষম প্লেট অনুসরণ করুন: অর্ধেক মৌসুমি সবজি ও শাক (লাউ, ঢেঁড়স, পালং/লাল শাক), এক-চতুর্থাংশ পরিমিত ভাত বা লাল আটার রুটি এবং এক-চতুর্থাংশ মাছ, ডিম বা মসুর ডাল।\n• দৈনিক লবণ ১ চা চামচের নিচে রাখুন এবং ডুবো তেলে ভাজা খাবার ও বাড়তি চিনি এড়িয়ে চলুন।\n• প্রতিদিন ৩০ মিনিট হাঁটা এবং ৭-৮ ঘণ্টা ঘুম সুস্থ থাকার মূল ভিত্তি।\n\nআপনার বাজেট অনুযায়ী দৈনিক মেনু দেখতে 'দৈনিক খাদ্য তালিকা' পেজ ব্যবহার করতে পারেন। কোনো দীর্ঘমেয়াদি অসুস্থতা বা ওষুধ সংক্রান্ত সিদ্ধান্তের জন্য অবশ্যই রেজিস্টার্ড চিকিৎসকের পরামর্শ নিন।`
        : `Evidence-based general nutrition guidance for your question ("${question.slice(0, 80)}"):\n• Follow the balanced Bangladeshi plate: half seasonal vegetables/greens, one-quarter controlled rice or whole wheat roti, and one-quarter fish, eggs, or lentils.\n• Keep daily salt below 5g (1 tsp), limit deep-fried foods, and skip sugary drinks.\n• Combine balanced eating with 30 minutes of daily brisk walking and 7–8 hours of sleep.\n\nYou can also generate a budget-specific meal plan in our Daily Diet Planner. For personalized medical diagnoses or medication questions, please consult a qualified physician.`,
  };
}

export async function askNutritionAssistant(
  question: string,
  preferredLang?: "bn" | "en",
  history: Array<{ role: "user" | "assistant"; content: string }> = []
): Promise<AssistantResponse> {
  const cleanQuestion = question.trim().slice(0, 1000);
  const lang = preferredLang ?? detectLanguage(cleanQuestion);

  const geminiKey = await getRuntimeEnv("GEMINI_API_KEY");
  const groqKey = await getRuntimeEnv("GROQ_API_KEY");
  const mode = (await getRuntimeEnv("AI_PROVIDER")) || "auto";

  const recentHistory = history
    .slice(-4)
    .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content.slice(0, 400)}`)
    .join("\n");

  const fullPrompt = `${SAFETY_SYSTEM_PROMPT}

Preferred response language: ${lang === "bn" ? "Bengali (বাংলা)" : "English"}
Recent conversation context:
${recentHistory || "(none)"}

User question: ${cleanQuestion}

Include 1-2 short trustworthy references (e.g., WHO, NHLBI DASH, CDC, NHS, or INFS/BARC Bangladesh) at the end.`;

  if ((mode === "auto" || mode === "gemini") && geminiKey) {
    try {
      const model = (await getRuntimeEnv("GEMINI_MODEL")) || "gemini-2.5-flash";
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": geminiKey,
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: fullPrompt }] }],
            generationConfig: { temperature: 0.3, maxOutputTokens: 700 },
          }),
          signal: AbortSignal.timeout(10000),
        }
      );
      if (res.ok) {
        const data = (await res.json()) as {
          candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
        };
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return {
            reply: text,
            provider: "gemini",
            language: lang,
            references: [
              { title: "WHO Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
              { title: "NIH NHLBI DASH", url: "https://www.nhlbi.nih.gov/education/dash-eating-plan" },
            ],
          };
        }
      }
    } catch {
      // Graceful fallback
    }
  }

  if ((mode === "auto" || mode === "groq") && groqKey) {
    try {
      const model = (await getRuntimeEnv("GROQ_MODEL")) || "llama-3.1-8b-instant";
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${groqKey}`,
        },
        body: JSON.stringify({
          model,
          temperature: 0.3,
          max_tokens: 700,
          messages: [
            { role: "system", content: SAFETY_SYSTEM_PROMPT },
            ...history.slice(-4),
            { role: "user", content: cleanQuestion },
          ],
        }),
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };
        const text = data.choices?.[0]?.message?.content?.trim();
        if (text) {
          return {
            reply: text,
            provider: "groq",
            language: lang,
            references: [
              { title: "WHO Healthy Diet", url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet" },
            ],
          };
        }
      }
    } catch {
      // Graceful fallback
    }
  }

  return buildFallbackResponse(cleanQuestion, lang);
}
