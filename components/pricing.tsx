"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAutoCycle } from "./portfolio/use-auto-cycle";
import { PricingCard } from "./pricing/pricing-card";
import { pricingPlans } from "./pricing/pricing-data";

export function Pricing() {
  const { activeIndex } = useAutoCycle(
    pricingPlans.map((_, i) => i.toString()),
    5000
  );

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Choose Your Creative Flow
          </h2>
          <p className="text-xl text-gray-600">
            Flexible plans for every stage of your brand's growth
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={plan.name}
                {...plan}
                isActive={index === activeIndex}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}