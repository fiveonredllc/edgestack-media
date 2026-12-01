import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Instrument_Serif } from "next/font/google";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "EdgeStack Media | Legal Lead Generation",
  description:
    "EdgeStack Media is a private performance network delivering qualified, consent-verified leads across legal, insurance and home services, with a specialization in legal lead generation: qualified leads and retained clients for law firms.",
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "EdgeStack Media | Legal Lead Generation",
    description:
      "Qualified, consent-verified leads across legal, insurance and home services. Specializing in qualified leads and retained clients for law firms. A private performance network, by invitation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-[#080605] text-bone antialiased p-2.5 sm:p-3.5 md:p-4.5 min-h-screen flex flex-col">
        <div className="grain" aria-hidden="true" />
        <div className="relative h-[calc(100vh-2.5rem)] rounded-[20px] md:rounded-[28px] border border-[#2d211e]/75 bg-ink overflow-hidden flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.95)]">
          {children}
        </div>
      </body>
    </html>
  );
}

