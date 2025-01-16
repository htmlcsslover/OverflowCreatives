"use client";

import { motion } from "framer-motion";
import { FeaturesGrid, features } from "./features/features-grid";
import { useAutoCycle } from "./portfolio/use-auto-cycle";

export function Features() {
  const { activeIndex } = useAutoCycle(
    features.map((_, i) => i.toString()),
    3000 // Cycle every 3 seconds
  );

  // Define the color cycle (Orange → Pink → Green)
  const colors = ["#FE5900", "#FE006E", "#B8FF02"];
  const currentColor = colors[activeIndex % colors.length];

  // Determine text and badge styles based on the background color
  const isGreenBackground = currentColor === "#B8FF02";
  const textColor = isGreenBackground ? "text-gray-900" : "text-white";
  const badgeBgColor = isGreenBackground
    ? "bg-gray-800"
    : "bg-white/20";
  const badgeTextColor = isGreenBackground ? "text-white" : "text-white";

  return (
    <section
      className="py-20 transition-colors duration-500"
      style={{
        backgroundColor: currentColor, // Sync section background with the active card
      }}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* Redesigned "Our Services" Section */}
          <div
            className={`inline-block mb-6 px-4 py-2 rounded-full ${badgeBgColor}`}
          >
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700 }}
              className={`text-lg font-semibold uppercase ${badgeTextColor}` }
            >
              Our Services
            </span>
          </div>

          <h2 className={`text-4xl font-extrabold mb-4 ${textColor}`}>
            Everything you need
          </h2>
          <p className={`text-lg max-w-2xl mx-auto ${textColor}/80`} style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
            Get all your design needs handled by our professional team with
            ease.
          </p>
        </motion.div>

        {/* Features Grid Section */}
        <FeaturesGrid activeIndex={activeIndex} currentColor={currentColor} />
      </div>
    </section>
  );
}
