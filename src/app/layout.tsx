import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { JsonLd } from "@/components/site/JsonLd";
import { site } from "@/content/site";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist",
  weight: "100 900",
});
const barlow = localFont({
  src: "./fonts/BarlowCondensed-Bold.ttf",
  variable: "--font-barlow",
  weight: "700",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Firebots 3501 · Fremont High Robotics",
    template: "%s · Firebots 3501",
  },
  description:
    "FRC Team 3501 Firebots — student-run robotics at Fremont High in Sunnyvale. Anyone with an appreciation for STEAM can succeed here.",
  openGraph: {
    title: "Firebots 3501",
    description:
      "Student-run robotics at Fremont High. Five competition teams. One shop.",
    url: site.url,
    siteName: "Firebots",
    type: "website",
    images: [
      {
        url: "/images/team-gallery/23-dsc-0108-nef.jpg",
        alt: "Fremont High Robotics at competition",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Firebots 3501",
    description: "Student-run robotics at Fremont High in Sunnyvale.",
    images: ["/images/team-gallery/23-dsc-0108-nef.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${barlow.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#main" className="skip">
          Skip to content
        </a>
        <Header />
        <main id="main" className="min-w-0 flex-1">
          {children}
        </main>
        <Footer />
        <JsonLd />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
