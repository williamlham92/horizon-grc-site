import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { ScrollHorizon } from "@/components/scroll-horizon";
import { SiteChrome } from "@/components/site-chrome";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeScript } from "@/components/theme-script";
import { site } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "../fonts/inter-latin-variable.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#07111f",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Horizon GRC and Privacy Advisors",
    template: "%s | Horizon GRC",
  },
  description: site.description,
  applicationName: site.shortName,
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: "Horizon GRC and Privacy Advisors",
    description: site.description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Horizon GRC — See further. Govern smarter." }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Horizon GRC and Privacy Advisors",
    description: site.description,
    images: ["/og-image.png"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} dark h-full antialiased`} suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col bg-transparent text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-deep focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to content
        </a>
        <ScrollHorizon />
        <SiteHeader />
        <main id="main" className="relative z-10 flex-1">
          {children}
        </main>
        <SiteFooter />
        <SiteChrome />
      </body>
    </html>
  );
}
