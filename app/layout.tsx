
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin", "cyrillic"],
});

export const metadata: Metadata = {
  title: "Масажні килимки ORTEK — активність і комфорт для стоп",
  description:
    "Масажні килимки-пазли ORTEK для дітей і дорослих. Жорсткі та м'які набори, математичний килимок. Оберіть свій варіант.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uk" data-scroll-behavior="smooth" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
