import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { PortfolioShell } from "@/components/layout/PortfolioShell";
import { siteProfile } from "@/data/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const defaultTitle = `${siteProfile.fullName} — ${siteProfile.role}`;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#040714",
};

export const metadata: Metadata = {
  title: {
    default: defaultTitle,
    template: `%s — ${siteProfile.fullName}`,
  },
  description: siteProfile.tagline,
  authors: [{ name: siteProfile.fullName }],
  creator: siteProfile.fullName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: defaultTitle,
    description: siteProfile.tagline,
    siteName: defaultTitle,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteProfile.tagline,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-full flex flex-col bg-background text-on-background font-body antialiased selection:bg-primary selection:text-on-primary">
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  );
}
