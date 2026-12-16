import type { Metadata } from "next";
import "./globals.css";
import { AppProvider } from "@/components/AppProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "SusthoJibon (সুস্থ জীবন) | Healthy Living, Within Your Budget",
    template: "%s | SusthoJibon (সুস্থ জীবন)",
  },
  description:
    "AI-powered health news aggregator, affordable Bangladeshi daily diet planner (৳100–৳300), heart & blood pressure lifestyle guide, and bilingual nutrition assistant.",
  keywords: [
    "SusthoJibon",
    "সুস্থ জীবন",
    "Bangladesh diet plan",
    "affordable healthy food Bangladesh",
    "high blood pressure diet Bangladesh",
    "cholesterol nutrition Bengali",
    "WHO health news Bangla",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-white text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <AppProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
