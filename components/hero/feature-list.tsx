"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

const features = [
  { text: "Dedicated design team", color: "#FE5900" },
  { text: "48-hour turnaround time", color: "#FF006E" },
  { text: "Unlimited design requests", color: "#B8FF02" },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export function FeatureList() {
  return (
    <motion.ul
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 my-8"
    >
      {features.map((feature, index) => (
        <motion.li
          key={index}
          variants={item}
          className="flex items-center gap-2 text-gray-300 text-lg"
        >
          <span className="flex items-center justify-center w-5 h-5 rounded-full" style={{ background: feature.color }}>
            <Check className="w-3 h-3 text-black" />
          </span>
          {feature.text}
        </motion.li>
      ))}
    </motion.ul>
  );
}