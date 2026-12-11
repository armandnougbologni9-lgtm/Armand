import type { Metadata, Viewport } from "next";
import { Caveat, Inter, Manrope } from "next/font/google";
import { Analytics } from "@/components/consent/analytics";
import { CookieBanner } from "@/components/consent/cookie-banner";
import { FloatingChat } from "@/components/layout/floating-chat";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { brandName, site } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope-src",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter-src",
  subsets: ["latin"],
});

const caveat = Caveat({
  variable: "--font-signature-src",
  subsets: ["latin"],
  weight: "700",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${brandName} — ${site.title}`,
    template: `%s | ${brandName}`,
  },
  description: site.description,
  keywords: ["création site web", "créateur de site web", "site vitrine", "application web", "freelance web", "Bénin", "Afrique"],
  authors: [{ name: site.fullName }],
  verification: { google: "muFEvBqvfVzGlAfxNylNsaC4hisEF0_-DFpe7CIjJbc" },
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: brandName,
    title: `${site.fullName} — ${brandName}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#84CC16",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${manrope.variable} ${inter.variable} ${caveat.variable}`}>
      <body className="flex min-h-screen flex-col bg-white">
        {/* Sans JavaScript, les blocs animés restent visibles */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <Header />
        <main className="flex-grow pt-24">{children}</main>
        <Footer />
        <FloatingChat />
        <CookieBanner />
        <Analytics />
      </body>
    </html>
  );
}
