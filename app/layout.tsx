import type { Metadata } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/inter";
import "@fontsource/ibm-plex-mono/400.css";
import "./globals.css";
import "./archive.css";
import PortfolioMotion from "@/components/portfolio-motion";
import TypewriterIntro from "@/components/typewriter-intro";

export const metadata: Metadata = {
  title: "Saumya — In the making",
  description: "Film, creative strategy and design. Selected work by Saumya Doharey.",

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
