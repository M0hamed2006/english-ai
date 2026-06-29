"use client";

import { HeroSection } from "@/components/sections/hero-section";
import { FeaturesSection } from "@/components/sections/features-section";
import { LevelsSection } from "@/components/sections/levels-section";
import { AIShowcaseSection } from "@/components/sections/ai-showcase-section";
import { CTASection } from "@/components/sections/cta-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <LevelsSection />
      <AIShowcaseSection />
      <CTASection />
    </>
  );
}
