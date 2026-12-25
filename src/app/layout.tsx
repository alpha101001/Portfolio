import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import Footer from "@/Components/Footer";
import NavBar from "@/Components/NavBar";
import { bio } from "@/Data/Constant";
import { absoluteUrl, withBasePath } from "@/Utils/Site";
import "./globals.css";

// Both files are cut down to the widths, weights and characters this site uses.
const anybody = localFont({
  src: "./fonts/Anybody.woff2",
  weight: "500 750",
  variable: "--font-anybody",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "100% 125%" }],
  // The matching fallback is in globals.css, because the automatic one ignores the font's width.
  adjustFontFallback: false,
  fallback: ["Anybody Fallback"],
});

const hanken = localFont({
  src: "./fonts/HankenGrotesk.woff2",
  weight: "400 700",
  variable: "--font-hanken",
  display: "swap",
});

// Chrome prepares a case study while the pointer rests on its link, so it opens at once.
// Other browsers ignore this.
const speculationRules = {
  prerender: [{ where: { href_matches: withBasePath("/work/*") }, eagerness: "moderate" }],
};

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl()),
  authors: [{ name: bio.name, url: absoluteUrl() }],
};

export const viewport: Viewport = { themeColor: "#07061f", colorScheme: "dark" };

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en" className={`${anybody.variable} ${hanken.variable}`}>
    <body className="font-sans">
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-control bg-primary px-4 py-3 font-bold text-ink focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <NavBar name={bio.name} resumePath={bio.resumePath} />
      <main id="main-content">{children}</main>
      <Footer />
      <script
        type="speculationrules"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(speculationRules) }}
      />
    </body>
  </html>
);

export default RootLayout;
