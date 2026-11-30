import type { Metadata, Viewport } from "next";
import { DM_Mono, DM_Sans } from "next/font/google";
import CustomCursor from "@/components/CustomCursor";
import { hero, site } from "@/content/site";
import { ogImage } from "@/lib/seo";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  // Absolute URLs for canonical, OG and Twitter tags (includes the /Richard_portfolio path).
  metadataBase: new URL(`${site.url}/`),
  title: { default: site.title, template: "%s | Richard Odhiambo" },
  description: hero.lead,
  authors: [{ name: site.name, url: site.linkedin }],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description: hero.lead,
    url: "./",
    images: [ogImage],
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image", title: site.title, description: hero.lead, images: [ogImage] },
};

export const viewport: Viewport = { themeColor: "#0b1f20" };

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  url: `${site.url}/`,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: site.locality, addressCountry: site.country },
  sameAs: [site.linkedin],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmMono.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
