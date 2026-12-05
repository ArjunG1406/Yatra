import type { Metadata } from "next";
import {
  Outfit,
  Inter_Tight,
  Plus_Jakarta_Sans,
  Space_Grotesk,
  Caveat,
} from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "./components/core/SmoothScroll";
import { Preloader } from "./components/core/Preloader";
import { Nav } from "./components/core/Nav";
import { Cursor } from "./components/core/Cursor";
import { BackToTop } from "./components/core/BackToTop";
import { Footer } from "./components/core/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-outfit",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-inter-tight",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
});

export const metadata: Metadata = {
  title: "Yathra ’27 | A Million Dollar Journey · Hult Prize UCEK",
  description:
    "Yathra ’27 is the premier collegiate venture pitching program organized by Hult Prize at University College of Engineering Kariavattom (UCEK), empowering student founders across India.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${interTight.variable} ${jakarta.variable} ${space.variable} ${caveat.variable} antialiased`}
    >
      <body className="min-h-screen bg-white text-zinc-950 flex flex-col">
        <SmoothScroll>
          {/* Subtle animated film grain overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[70] film-grain opacity-35"
          />

          <Preloader />
          <Cursor />
          <Nav />
          <BackToTop />

          {/* Main page foreground lifts over sticky Footer on desktop (>= 1024x860) */}
          <div className="relative z-10 flex-1 bg-white">{children}</div>

          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
