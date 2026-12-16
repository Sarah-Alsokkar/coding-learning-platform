import type { Metadata } from "next";
import { ProgressProvider } from "@/components/progress-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "مدار | تعلّم البرمجة",
  description: "مساحة عربية للتعلّم العملي للبرمجة خطوة بخطوة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body><ProgressProvider>{children}</ProgressProvider></body>
    </html>
  );
}
