"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

export function Navbar() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-white/10"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-8">
            {/* Logo for larger screens */}
            <div className="hidden md:block">
              <Image
                src="/overflow-text-logo.svg"
                alt="Overflow"
                width={180}
                height={40}
                className="h-8 w-auto"
              />
            </div>
            {/* Logo for mobile */}
            <div className="block md:hidden">
              <Image
                src="/overflow-icon.svg"
                alt="Overflow"
                width={40}
                height={40}
                className="h-8 w-auto"
              />
            </div>
          </div>

          <Button
            className="bg-[#FE5900] hover:bg-[#FF006E] text-white"
            onClick={() => window.open("https://bit.ly/CallWithOverflow")}
          >
            Book a Call
          </Button>
        </div>
      </div>
    </motion.nav>
  );
}