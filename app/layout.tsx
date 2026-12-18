import type { Metadata } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import "./archive.css";
import PortfolioMotion from "@/components/portfolio-motion";
import TypewriterIntro from "@/components/typewriter-intro";
import { siteDescription, siteName, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Saumya Doharey — Filmmaker & creative strategist",
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName,
    title: "Saumya Doharey — Filmmaker & creative strategist",
    description: siteDescription,
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Saumya Doharey — Filmmaker in the making" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Saumya Doharey — Filmmaker & creative strategist",
    description: siteDescription,
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">
        <script dangerouslySetInnerHTML={{ __html: "try { if (sessionStorage.getItem('portfolio-intro-seen')) { document.documentElement.classList.add('intro-seen'); } else { sessionStorage.setItem('portfolio-intro-seen', '1'); } } catch {}" }} />
        <TypewriterIntro />
        <PortfolioMotion>{children}</PortfolioMotion>
      </body>
    </html>
  );
}
