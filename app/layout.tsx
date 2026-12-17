import type { Metadata, Viewport } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const description =
  "Muhammad Anas is a Computer Science graduate in Islamabad focused on AI, machine learning and computer vision: sign language detection, image datasets and Python applications.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Muhammad Anas | AI, Machine Learning & Computer Vision", template: "%s | Muhammad Anas" },
  description,
  keywords: ["Muhammad Anas", "AI", "Machine Learning", "Computer Vision", "Sign Language Detection", "Python", "Portfolio", "Islamabad"],
  authors: [{ name: profile.name }],
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title: "Muhammad Anas | AI, Machine Learning & Computer Vision", description, siteName: "Muhammad Anas" },
  twitter: { card: "summary_large_image", title: "Muhammad Anas | AI & Computer Vision", description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#bcc8d8", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Computer Science graduate (AI / Machine Learning / Computer Vision)",
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Islamabad", addressCountry: "PK" },
  alumniOf: "Sir Syed CASE Institute of Technology",
  sameAs: [profile.linkedin, profile.github],
  url: siteUrl,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${sora.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("theme");document.documentElement.dataset.theme=t||"light"}catch(e){}` }} /></head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
