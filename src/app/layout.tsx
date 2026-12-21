import type { Metadata } from "next";
import { Big_Shoulders, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RouteLoader } from "@/components/route-loader";
import { CookieConsent } from "@/components/cookie-consent";

// Body + UI.
const body = Instrument_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

// Display: condensed varsity grotesk for titles.
const display = Big_Shoulders({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: {
    default: "IHS DECA",
    template: "%s · IHS DECA",
  },
  description:
    "Independence High School DECA: menu, rec forms, store signups, and competition resources.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark ${body.variable} ${display.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col overflow-x-clip">
        {/* Page-transition loading screen (≥1s, Knights mark + "loading"). */}
        <RouteLoader />

        <Navbar />

        {/* Dynamic page area */}
        <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-12 sm:px-6 sm:py-16">
          {children}
        </main>

        <Footer />

        {/* First-visit cookie notice (bottom of screen). */}
        <CookieConsent />
      </body>
    </html>
  );
}
