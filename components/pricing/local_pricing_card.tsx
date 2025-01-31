"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

interface PricingCardProps {
  name: string;
  price: number;
  description: string;
  features: string[];
  tagline: string;
  isPopular?: boolean;
  isActive: boolean;
}

export function LocalPricingCard({
  name,
  price,
  description,
  features,
  tagline,
  isPopular,
  isActive,
}: PricingCardProps) {
  return (
    <motion.div
      className={`rounded-2xl p-8 ${
        isPopular ? 'bg-gradient-to-br from-[#FE5900] to-[#FF006E] text-white' : 'bg-white'
      } ${isActive ? 'scale-105' : 'scale-100'}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
    >
      <div className="text-center mb-8">
        {isPopular && (
          <span className="inline-block px-4 py-1 bg-white/20 rounded-full text-sm mb-4">
            Most Popular
          </span>
        )}
        <h3 className={`text-2xl font-bold ${!isPopular && 'text-gray-900'}`}>{name}</h3>
        <div className="mt-4">
          <span className="text-4xl font-bold">₱{price}</span>
          <span className={`${!isPopular && 'text-gray-600'}`}>/month</span>
        </div>
        <p className={`mt-2 ${!isPopular && 'text-gray-600'}`}>{description}</p>
      </div>

      <ul className="space-y-4 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <Check className={`w-5 h-5 ${isPopular ? 'text-white' : 'text-[#FE5900]'}`} />
            <span className={!isPopular ? 'text-gray-600' : undefined}>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="text-center">
        <Button
          className={`w-full py-6 ${
            isPopular
              ? 'bg-white text-[#FE5900] hover:bg-[#B8FF02] hover:text-black'
              : 'bg-[#FE5900] text-white hover:bg-[#FF006E]'
          }`}
          onClick={() => window.open("https://bit.ly/CallWithOverflow")}
        >
          Get Started
        </Button>
        <p className={`mt-4 text-sm ${!isPopular && 'text-gray-500'}`}>{tagline}</p>
      </div>
    </motion.div>
  );
}