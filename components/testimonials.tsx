"use client";

import { motion } from "framer-motion";
import { TestimonialSlider } from "./testimonials/testimonial-slider";

export function Testimonials() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-5" />
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Hear From Brands That Trust Us
          </h2>
          <p className="text-xl text-gray-600">
            Join our long list of happy clients and transform your brand today!
          </p>
        </motion.div>

        <TestimonialSlider />
      </div>
    </section>
  );
}