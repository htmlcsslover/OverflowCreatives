"use client";

import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
// import { Portfolio } from "@/components/portfolio";
// import { Testimonials } from "@/components/testimonials";
import { Pricing } from "@/components/pricing";
import { CtaSection } from "@/components/cta-section";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      {/* <Portfolio /> */}
      <Pricing />
      {/* <Testimonials /> */}
      <CtaSection />
    </main>
  );
}
