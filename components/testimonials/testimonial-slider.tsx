"use client";

import { motion, AnimatePresence } from "framer-motion";
import { TestimonialCard } from "../testimonial-card";
import { useAutoCycle } from "../portfolio/use-auto-cycle";

export const testimonials = [
  {
    name: "Sarah Johnson",
    company: "Tech Innovators Inc.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    text: "Working with Overflow Creatives has transformed our brand identity. Their quick turnaround and attention to detail are exceptional.",
  },
  {
    name: "Michael Chen",
    company: "Growth Startup",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
    text: "The dedicated project manager made communication seamless. They consistently deliver high-quality designs that exceed our expectations.",
  },
  {
    name: "Emily Rodriguez",
    company: "Digital Solutions Co.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80",
    text: "The unlimited design service has given us the flexibility we needed. Their team truly understands our brand and delivers consistently.",
  },
];

export function TestimonialSlider() {
  const { activeIndex } = useAutoCycle(
    testimonials.map((_, i) => i.toString()),
    4000
  );

  return (
    <div className="relative overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`transition-opacity duration-500 ${
                index === activeIndex ? "opacity-100" : "opacity-40"
              }`}
            >
              <TestimonialCard {...testimonial} />
            </div>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}