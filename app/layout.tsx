import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.40x0training.com"),
  title: {
    default: "40X0 Training — Move Better. Lift Heavier. Last Longer.",
    template: "%s · 40X0 Training",
  },
  description:
    "Three-tier strength and mobility coaching with A.J. Harper at DIAKADI, San Francisco. In-person, online, and self-directed programs built on real data.",
  keywords: [
    "personal trainer San Francisco",
    "strength coach",
    "mobility training",
    "online coaching",
    "DIAKADI",
    "1RM calculator",
    "A.J. Harper",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "40X0 Training — Move Better. Lift Heavier. Last Longer.",
    description:
      "Strength & mobility coaching with A.J. Harper at DIAKADI, San Francisco — in-person, online, and self-directed.",
    url: "https://www.40x0training.com",
    siteName: "40X0 Training",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "40X0 Training",
    description: "Move Better. Lift Heavier. Last Longer.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthClub",
    name: "40X0 Training",
    description:
      "Strength and mobility coaching with A.J. Harper — in-person, online, and self-directed.",
    url: "https://www.40x0training.com",
    email: "aj@40x0training.com",
    slogan: "Move Better. Lift Heavier. Last Longer.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "290 Division St Fl 2",
      addressLocality: "San Francisco",
      addressRegion: "CA",
      postalCode: "94103",
      addressCountry: "US",
    },
    founder: {
      "@type": "Person",
      name: "A.J. Harper",
      jobTitle: "Strength & Mobility Coach",
      alumniOf: "San Francisco State University",
    },
    sameAs: ["https://instagram.com/40x0training"],
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
