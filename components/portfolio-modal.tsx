"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface PortfolioModalProps {
  item: {
    thumbnail: string;
    modalImage: string;
    title: string;
    description: string;
    category: string;
  };
  onClose: () => void;
}

export function PortfolioModal({ item, onClose }: PortfolioModalProps) {
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose(); // Close modal when clicking outside the content frame
    }
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex justify-center items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={handleBackdropClick} // Detect outside clicks
    >
      <motion.div
        className="relative bg-white rounded-2xl overflow-hidden w-[90%] max-w-5xl shadow-xl"
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.9 }}
      >
        {/* Modal Image */}
        <Image
          src={item.modalImage}
          alt={item.title}
          width={1200}
          height={600}
          className="w-full h-[500px] md:h-[600px] object-cover"
        />

        {/* Details Section */}
        <div className="p-8 md:p-10">
          <h3 className="text-3xl font-bold mb-4 text-gray-900">{item.title}</h3>
          <p className="text-lg text-gray-700 mb-6">{item.description}</p>
          <span className="inline-block px-4 py-2 bg-[#FE5900] text-white text-sm font-medium rounded-full">
            {item.category}
          </span>
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black"
        >
          ✕
        </button>
      </motion.div>
    </motion.div>
  );
}
