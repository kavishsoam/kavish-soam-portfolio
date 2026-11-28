import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { profile } from "@/lib/content";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
});

const siteUrl = getSiteUrl();
const description =
  "Kavish Soam is a Technical Solutions Lead and full-stack developer in Gurugram, working with Node.js, TypeScript, Angular, React, Next.js, and AWS Lambda.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Kavish Soam · Technical Solutions Lead",
    template: "%s · Kavish Soam",
  },
  description,
  keywords: [
    "Kavish Soam",
    "Technical Solutions Lead",
    "Full Stack Developer",
    "Node.js",
    "Angular",
    "React",
    "AWS Lambda",
    "Gurugram",
  ],
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "Kavish Soam",
    title: "Kavish Soam · Technical Solutions Lead",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Kavish Soam · Technical Solutions Lead",
    description,
  },
  alternates: { canonical: siteUrl },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    email: profile.email,
    telephone: profile.phone,
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Vishveshwarya Group of Institutions",
    },
    worksFor: {
      "@type": "Organization",
      name: "Gemini Solutions Pvt Ltd",
    },
    sameAs: [profile.linkedin, profile.github],
  };

  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable} h-full scroll-smooth`}>
      <body className="min-h-full bg-paper text-ink antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-cream"
        >
          Skip to content
        </a>
        <Header />
        <div id="content">{children}</div>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
