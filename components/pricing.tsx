"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useAutoCycle } from "./portfolio/use-auto-cycle";
import { PricingCard } from "./pricing/pricing-card";
import { pricingPlans } from "./pricing/pricing-data";
import { Clock } from "lucide-react";

const timelineItems = [
  { hours: 8, task: "Brainstorming & research" },
  { hours: 12, task: "Creating mood boards" },
  { hours: 6, task: "Font & color exploration" },
  { hours: 16, task: "Design iterations" },
  { hours: 8, task: "Stakeholder feedback" },
  { hours: 10, task: "Brand guidelines" },
  { hours: 14, task: "Asset preparation" },
  { hours: "∞", task: "Revisions & tweaks..." },
];

export function Pricing() {
  const { activeIndex } = useAutoCycle(
    pricingPlans.map((_, i) => i.toString()),
    5000
  );

  const totalHours = timelineItems
    .filter((item) => typeof item.hours === "number")
    .reduce((acc, item) => acc + item.hours, 0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why waste 74+ hours doing it yourself?
          </h2>
          <p className="text-xl text-gray-600">
          Focus on growing your business while our team takes care of all your design needs—efficient, professional, and hassle-free.
          </p>
        </motion.div>

        {/* Timeline Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-20"
        >
          <div className="bg-white shadow-md rounded-2xl p-8">
            {timelineItems.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 mb-4 last:mb-0"
              >
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-[#FE5900] font-mono">
                    {item.hours} hrs
                  </span>
                </div>
                <div className="flex-grow border-b border-gray-300 mx-4" />
                <div className="flex-shrink-0 text-gray-800">{item.task}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* "Choose Your Creative Flow" Header */}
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

        {/* Pricing Plans Section */}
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
