"use client";

import { Hero } from "@/components/hero";
import { Features } from "@/components/features";
import { Portfolio } from "@/components/portfolio";
// import { Testimonials } from "@/components/testimonials";
import { LocalPricing } from "@/components/local_pricing";
import { CtaSection } from "@/components/cta-section";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Hero />
      <Features />
      <Portfolio />
      <LocalPricing />
      {/* <Testimonials /> */}
      <CtaSection />
    </main>
  );
}
