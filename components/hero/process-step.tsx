"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

interface ProcessStepProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  isActive: boolean;
  isLast?: boolean;
  onClick: () => void;
}

export function ProcessStep({
  icon,
  title,
  description,
  isActive,
  isLast,
  onClick
}: ProcessStepProps) {
  return (
    <motion.div
      className={`relative rounded-xl cursor-pointer transition-all duration-300 ${
        isActive ? 'bg-white shadow-lg' : 'bg-white/5 hover:bg-white/10'
      }`}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="p-4 flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
            isActive ? 'bg-[#FE5900]' : 'bg-white/5'
          }`}
        >
          {icon}
        </div>
        <div className="flex-1">
          <h3 className={`font-medium ${isActive ? 'text-black' : 'text-white'}`}>
            {title}
          </h3>
          <p className={`text-sm ${isActive ? 'text-gray-600' : 'text-gray-400'}`}>
            {description}
          </p>
        </div>
        {isActive && (
          <div className="ml-auto">
            <Check className="w-5 h-5 text-[#FE5900]" />
          </div>
        )}
      </div>
      {!isLast && (
        <div className="absolute left-6 top-16 w-0.5 h-6 bg-white/10" />
      )}
    </motion.div>
  );
}