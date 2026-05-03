import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kanokwan Riamsri | Portfolio",
  description:
    "Junior Frontend / Fullstack Developer portfolio showcasing web applications, NLP systems, dashboards, UX/UI work, and real-world projects.",
  openGraph: {
    title: "Kanokwan Riamsri | Portfolio",
    description:
      "Portfolio of Kanokwan Riamsri — Web, NLP, Dashboard, UX/UI projects.",
    url: "https://kanokwan-riamsri.vercel.app",
    siteName: "Kanokwan Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Kanokwan Portfolio Preview",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kanokwan Riamsri | Portfolio",
    description:
      "Frontend / Fullstack Developer portfolio with real-world projects.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}