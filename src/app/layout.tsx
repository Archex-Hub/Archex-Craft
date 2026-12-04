import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SitePreloader } from "@/components/SitePreloader";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

// Single geometric sans-serif fallback (weights 400, 500, 600, 700) until licensed Vankis .woff2 files are added
const vankisFallback = Plus_Jakarta_Sans({
  variable: "--font-vankis-fallback",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Archex Craft — Software Built Around Your Needs",
    template: "%s | Archex Craft",
  },
  description:
    "Websites, web applications, custom software, AI automation, mobile apps, and e-commerce built around the way your business works.",
  openGraph: {
    title: "Archex Craft — Software Built Around Your Needs",
    description:
      "Websites, apps and business software built around your needs. Clear pricing, direct communication with developers, and full code ownership.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${vankisFallback.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-midnight-teal font-sans text-white selection:bg-aqua-splash/30">
        <MotionProvider>
          <SitePreloader />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-aqua-splash focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-midnight-teal"
          >
            Skip to content
          </a>
          <SiteHeader />
          <main id="main-content" className="flex-1 overflow-x-clip">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
      </body>
    </html>
  );
}
