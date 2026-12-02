import { Preloader } from "./components/core/Preloader";
import { Hero } from "./components/home/Hero";
import { ZoomReveal } from "./components/home/ZoomReveal";
import { HighlightBands } from "./components/home/HighlightBands";
import { AboutSection } from "./components/home/AboutSection";
import { PastChapters } from "./components/home/PastChapters";
import { SdgSection } from "./components/home/SdgSection";
import { RoadmapSection } from "./components/home/RoadmapSection";
import { EligibilitySection } from "./components/home/EligibilitySection";
import { PartnersSection } from "./components/home/PartnersSection";

export default function Home() {
  return (
    <main>
      <Preloader />
      <Hero />
      <ZoomReveal />
      <HighlightBands />
      <AboutSection />
      <PastChapters />
      <SdgSection />
      <RoadmapSection />
      <EligibilitySection />
      <PartnersSection />
    </main>
  );
}
