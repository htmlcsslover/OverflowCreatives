"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PortfolioModalProps {
  item: {
    image: string;
    title: string;
    description: string;
    category: string;
  };
  onClose: () => void;
}

export function PortfolioModal({ item, onClose }: PortfolioModalProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-lg flex justify-center items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose} // Clicking outside closes modal
    >
      <motion.div
        className="relative bg-white rounded-2xl overflow-hidden max-w-[90vw] md:max-w-[80vw] lg:max-w-[70vw] xl:max-w-[60vw] shadow-lg max-h-[80vh] flex flex-col"
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.8 }}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
      >
        {/* Responsive Image */}
        <div className="relative w-full h-[60vh] md:h-[50vh] lg:h-[40vh]">
          <Image
            src={item.image}
            alt={item.title}
            layout="fill"
            objectFit="cover"
          />
        </div>
        <div className="p-6 max-h-[40vh] overflow-y-auto">
          <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
          <p className="text-gray-700">{item.description}</p>
        </div>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 z-10"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}
