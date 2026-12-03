import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { profile } from "@/data/profile";
import LiquidGlassManager from "@/components/fx/LiquidGlassManager";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

const description =
  `${profile.name} — ${profile.title} in ${profile.location} with ${profile.yearsExperience} years of experience. ` +
  "Backend-strong across Python/Django, Node.js and Java/Spring Boot, with React/Next.js and PostgreSQL. " +
  "Booking platforms, marketplaces, LMS and SaaS products on Azure and AWS.";

const ogImage = encodeURI(profile.profileImage);

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} | ${profile.title}`,
    template: `%s | ${profile.name}`,
  },
  description,
  keywords: [
    "Saud Ali Khan",
    "Full Stack Developer",
    "Backend Developer",
    "Django Developer",
    "Next.js Developer",
    "Python Developer",
    "Bengaluru",
    "Bangalore",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: profile.siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: profile.siteUrl,
    siteName: profile.name,
    title: `${profile.name} | ${profile.title}`,
    description,
    locale: "en_US",
    images: [{ url: ogImage, alt: `${profile.name} — ${profile.title}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} | ${profile.title}`,
    description,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  url: profile.siteUrl,
  image: `${profile.siteUrl}${ogImage}`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "HKBK College of Engineering" },
  worksFor: { "@type": "Organization", name: "ARN & Co" },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: ["Python", "Django", "Django REST Framework", "Node.js", "Java", "Spring Boot", "React", "Next.js", "PostgreSQL", "Azure", "AWS"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${outfit.variable} font-sans bg-[#050505] text-white selection:bg-purple-500/30`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <LiquidGlassManager />
      </body>
    </html>
  );
}
