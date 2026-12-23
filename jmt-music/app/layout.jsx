import "./globals.css";
import { GoogleAnalytics } from "@next/third-parties/google";
import { AnalyticsClickTracker, MicrosoftClarity } from "@/components/analytics";
import { SiteShell } from "@/components/site-shell";

export const metadata = {
  metadataBase: new URL("https://jmtmusic.studio"),
  title: {
    default: "JMT Music — Your Personal Producer",
    template: "%s"
  },
  description: "Jonathan Tripp works one-on-one with independent artists and songwriters to turn ideas, demos and unfinished songs into finished, fully produced music.",
  openGraph: {
    siteName: "JMT Music",
    title: "JMT Music — Your Personal Producer",
    description: "One-on-one music production for independent artists and songwriters.",
    images: [{ url: "/images/jonathan-tripp-piano.jpg", width: 1200, height: 1600, alt: "Jonathan Tripp at a grand piano" }]
  },
  // Business profile site verification (requested Dec 23, 2026).
  other: {
    "business-profile-verification": "e7Z1FUktMZIzoIshqbAbKBBxfrZsXghfygBBOTrO1SY"
  }
};

export default function RootLayout({ children }) {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        {(gaId || clarityId) && <AnalyticsClickTracker />}
        {gaId && <GoogleAnalytics gaId={gaId} />}
        {clarityId && <MicrosoftClarity projectId={clarityId} />}
      </body>
    </html>
  );
}
