"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";
import { ProcessVisualization } from "@/components/hero/process-visualization";

// Dynamically import motion components for client-side rendering
const MotionDiv = dynamic(() => import("framer-motion").then((mod) => mod.motion.div), { ssr: false });

export function Hero() {
  return (
    <div className="min-h-[75vh] bg-black flex items-center justify-center px-4 pt-12">
      <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        {/* Left Column - Content */}
        <MotionDiv
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="max-w-4xl mx-auto text-center lg:text-left relative z-10">
            {/* Logo */}
            <div className="mb-8">
              <Image
                src="/overflow-text-logo.svg"
                alt="Overflow"
                width={300}
                height={80}
                className="hidden lg:block"
              />
              <Image
                src="/overflow-text-logo.svg"
                alt="Overflow"
                width={120}
                height={120}
                className="lg:hidden mx-auto"
              />
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800 }}>
              Design your brand with real humans
              <span
                className="text-sm md:text-lg font-normal ml-2 align-top inline-block"
                style={{
                  fontFamily: "'Chewy', sans-serif",
                  color: "#FF006E",
                }}
              >
                not AI 🤖
              </span>
            </h1>

            <div className="mt-4 space-y-4">
              <h2 className="text-lg md:text-xl text-gray-400" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
                Unlimited graphic design service for ambitious brands:
              </h2>
              <ul className="space-y-2 text-gray-300 text-base md:text-lg" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
                <li className="flex items-center justify-center lg:justify-start">
                  <span className="text-[#FE5900] mr-2">✓</span>
                  Dedicated design team
                </li>
                <li className="flex items-center justify-center lg:justify-start">
                  <span className="text-[#FF006E] mr-2">✓</span>
                  48-hour turnaround time
                </li>
                <li className="flex items-center justify-center lg:justify-start">
                  <span className="text-[#B8FF02] mr-2">✓</span>
                  Unlimited design requests
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <Button
                size="lg"
                className="bg-[#FE5900] hover:bg-[#FF006E] text-white px-6 py-4 text-lg transform transition-all duration-300 hover:scale-105"
                style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}
                onClick={() => window.open("https://bit.ly/CallWithOverflow")}
              >
                Book Your Free Design Call Today
              </Button>
              <p className="text-gray-400 mt-4 text-sm" style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600 }}>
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
            </div>
          </div>
        </MotionDiv>

        {/* Right Column - Process Visualization */}
        <MotionDiv
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex justify-center"
        >
          <ProcessVisualization />
        </MotionDiv>
      </div>
    </div>
  );
}
