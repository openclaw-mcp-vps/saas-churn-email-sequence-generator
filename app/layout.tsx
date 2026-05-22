import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ChurnBack – Generate Retention Emails from Churn Patterns",
  description: "Analyze SaaS churn data and auto-generate personalized win-back email sequences based on cancellation reasons and user behavior.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="03ee3c88-15b9-4312-b873-89990c971bd6"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
