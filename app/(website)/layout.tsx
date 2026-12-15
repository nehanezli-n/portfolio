import type { Metadata } from "next";
import { League_Gothic, Space_Grotesk } from "next/font/google";
import { MotionConfig } from "motion/react";
import { LenisProvider } from "@/components/ui/LenisProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { NavigationProgress } from "@/components/ui/NavigationProgress";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { SITE } from "@/content/site";
import "../globals.css";

const leagueGothic = League_Gothic({
  variable: "--font-league-gothic",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  adjustFontFallback: true,
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  adjustFontFallback: true,
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Best Digital Marketing Expert in Malappuram`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.seoDescription,
  openGraph: {
    title: `${SITE.name} — Best Digital Marketing Expert in Malappuram`,
    description: SITE.seoDescription,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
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
      className={`${leagueGothic.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-bone selection:bg-coral selection:text-ink">
        <MotionConfig reducedMotion="user">
          <LenisProvider>
            <div className="grain-overlay" aria-hidden="true" />
            <NavigationProgress />
            <CustomCursor />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </LenisProvider>
        </MotionConfig>
      </body>
    </html>
  );
}
