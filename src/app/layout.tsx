import type { Metadata, Viewport } from "next";
import { Overpass } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { education, experiences, personalInfo } from "@/data/resume";
import { siteUrl } from "@/lib/site";
import ThemeProvider from "@/components/ThemeProvider";
import "@/app/globals.css";

const overpass = Overpass({
  variable: "--font-overpass",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
};

export const viewport: Viewport = {
  themeColor: "#26262a",
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  url: siteUrl,
  jobTitle: experiences[0].role.fr,
  alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
  address: { "@type": "PostalAddress", addressLocality: personalInfo.location, addressCountry: "FR" },
  sameAs: [personalInfo.linkedin, personalInfo.github],
};

// Runs before the first paint, so visitors who chose the light theme never see a dark flash.
const applyStoredTheme = `try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch{}`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={overpass.variable}
      // Smooth scrolling is for the sections of a page, not for going from one page to another.
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: applyStoredTheme }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider>{children}</ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
