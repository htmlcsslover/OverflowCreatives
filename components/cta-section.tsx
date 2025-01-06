"use client";

import { ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function CtaSection() {
  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Updated Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Transform Your Brand?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Experience unlimited design support crafted for ambitious brands like yours.
          </p>

          {/* Updated Button */}
          <Button
            size="lg"
            className="bg-[#FE5900] text-white hover:bg-[#FE006E] px-8 py-6 text-lg transform transition-all duration-300 hover:scale-105"
            onClick={() =>
              window.open("https://bit.ly/CallWithOverflow")
            }
          >
            Book Your Free Design Call Today
            <ChevronRight className="ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
