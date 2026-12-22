import type { Metadata, Viewport } from "next";
import { Poppins } from "next/font/google";
import type { ReactNode } from "react";
import Footer from "@/Components/Footer";
import NavBar from "@/Components/NavBar";
import { bio } from "@/Data/Constant";
import { absoluteUrl } from "@/Utils/Site";
import "./globals.css";

// Downloaded at build time and served from this site.
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl()),
  authors: [{ name: bio.name, url: absoluteUrl() }],
};

export const viewport: Viewport = { themeColor: "#070814", colorScheme: "dark" };

const RootLayout = ({ children }: { children: ReactNode }) => (
  <html lang="en" data-scroll-behavior="smooth" className={poppins.variable}>
    <body className="font-sans">
      <a
        href="#main-content"
        className="fixed top-3 left-3 z-[60] -translate-y-24 rounded-lg bg-focus px-4 py-3 font-semibold text-background focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <NavBar name={bio.name} resumePath={bio.resumePath} />
      <main id="main-content">{children}</main>
      <Footer />
    </body>
  </html>
);

export default RootLayout;
