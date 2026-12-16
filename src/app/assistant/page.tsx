import React from "react";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";
import { PageHeader } from "@/components/PageHeader";
import { MedicalDisclaimerBanner } from "@/components/MedicalDisclaimerBanner";

export const metadata = {
  title: "AI Health & Nutrition Assistant | AI পুষ্টি সহায়ক",
};

export default function AssistantPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <PageHeader
        badgeBn="বাংলা ও ইংরেজি AI চ্যাটবট"
        badgeEn="Bilingual Nutrition Assistant"
        titleBn="AI পুষ্টি ও স্বাস্থ্য সহায়ক"
        titleEn="AI Health & Nutrition Assistant"
        subtitleBn="দৈনন্দিন খাবার, ভাত ও ওজন, সাশ্রয়ী প্রোটিন, কোলেস্টেরল, ফাইবার বা লবণ সংক্রান্ত যেকোনো প্রশ্ন বাংলা বা ইংরেজিতে জিজ্ঞাসা করুন।"
        subtitleEn="Ask practical nutrition questions in Bengali or English. Responses prioritize affordable Bangladeshi foods and cite trusted public health institutions."
      />
      <AiAssistantWidget />
      <MedicalDisclaimerBanner showEmergency />
    </div>
  );
}
