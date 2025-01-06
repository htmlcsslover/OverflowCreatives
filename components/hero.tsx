"use client";

import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ProcessVisualization } from "@/components/hero/process-visualization";

export function Hero() {
  return (
    <div className="min-h-[75vh] bg-black flex items-center justify-center px-4 pt-12">
      {/* Add style block for @import */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Chewy&family=Gabarito&family=Mouse+Memoirs&family=Outfit:wght@100..900&display=swap');`}
      </style>

      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Column - Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-4xl mx-auto text-center lg:text-left relative z-10">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-8"
            >
              <Image
                src="/overflow-text-logo.svg"
                alt="Overflow"
                width={300}
                height={80}
                className="hidden lg:block"
              />
              <Image
                src="/overflow-icon.svg"
                alt="Overflow"
                width={120}
                height={120}
                className="lg:hidden mx-auto"
              />
            </motion.div>

            <motion.h1
              className="text-4xl md:text-6xl font-bold text-white mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Design your brand with real humans
              <span
                className="text-sm md:text-lg font-normal ml-2 align-top inline-block"
                style={{
                  fontFamily: "'Chewy', sans-serif",
                  color: "#FF006E", // Keep the color of the text
                }}
              >
                not AI 🤖
              </span>
            </motion.h1>

            <motion.div
              className="mt-4 space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <h2 className="text-lg md:text-xl text-gray-400">
                Unlimited graphic design service for ambitious brands:
              </h2>
              <ul className="space-y-2 text-gray-300 text-base md:text-lg">
                <motion.li
                  className="flex items-center justify-center lg:justify-start"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-[#FE5900] mr-2">✓</span>
                  Dedicated design team
                </motion.li>
                <motion.li
                  className="flex items-center justify-center lg:justify-start"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-[#FF006E] mr-2">✓</span>
                  48-hour turnaround time
                </motion.li>
                <motion.li
                  className="flex items-center justify-center lg:justify-start"
                  whileHover={{ scale: 1.05 }}
                >
                  <span className="text-[#B8FF02] mr-2">✓</span>
                  Unlimited design requests
                </motion.li>
              </ul>
            </motion.div>

            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Button
                size="lg"
                className="bg-[#FE5900] hover:bg-[#FF006E] text-white px-6 py-4 text-lg transform transition-all duration-300 hover:scale-105"
                onClick={() => window.open("https://bit.ly/CallWithOverflow")}
              >
                Book Your Free Design Call Today
                <ChevronRight className="ml-2" />
              </Button>
              <p className="text-gray-400 mt-4 text-sm">
                Companies that prioritize design experience a 41% increase in market share and a 50% boost in customer loyalty.
                <a
                  href="https://landing.adobe.com/en/na/products/marketing-cloud/350450-forrester-design-led-business.html?utm_source=chatgpt.com"
                  className="text-orange-500 hover:text-orange-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  (Source: Adobe)
                </a>
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Right Column - Process Visualization */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <ProcessVisualization />
        </motion.div>
      </div>
    </div>
  );
}
