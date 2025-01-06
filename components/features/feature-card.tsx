"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  isActive: boolean;
  currentColor: string;
}

export function FeatureCard({
  icon: Icon,
  title,
  description,
  isActive,
  currentColor,
}: FeatureCardProps) {
  // Use the current color for active cards and white for inactive ones
  const activeBgColor = isActive ? currentColor : "white";
  const textColor = isActive
    ? currentColor === "#B8FF02" // Black text for green
      ? "text-black"
      : "text-white"
    : "text-gray-900";

  const descriptionTextColor = isActive
    ? currentColor === "#B8FF02"
      ? "text-black/80"
      : "text-gray-100"
    : "text-gray-600";

  // Stronger shadow for active cards
  const boxShadow = isActive
    ? "0px 8px 24px rgba(0, 0, 0, 0.3), 0px 4px 12px rgba(0, 0, 0, 0.15)"
    : "0px 4px 12px rgba(0, 0, 0, 0.1)";

  // Border for stronger separation
  const border = isActive ? "2px solid rgba(0, 0, 0, 0.2)" : "2px solid #E5E7EB"; // Default border-gray-200

  return (
    <motion.div
      className={`group p-6 rounded-2xl transition-all duration-500`}
      style={{
        backgroundColor: activeBgColor,
        boxShadow: boxShadow,
        border: border,
      }}
      animate={{
        scale: isActive ? 1.05 : 1,
        y: isActive ? -5 : 0,
      }}
      transition={{ duration: 0.3 }}
    >
      <div className={`mb-4 ${textColor}`}>
        <Icon className="w-10 h-10" />
      </div>
      <h3 className={`text-xl font-bold mb-2 ${textColor}`}>{title}</h3>
      <p className={`text-sm ${descriptionTextColor}`}>{description}</p>
    </motion.div>
  );
}
