"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PortfolioCard } from "../portfolio-card";
import { PortfolioModal } from "../portfolio-modal";

export const portfolioItems = [
  {
    image: "https://images.unsplash.com/photo-1541462608143-67571c6738dd",
    title: "Eco-friendly Brand Identity",
    description: "Complete brand identity system for a sustainable product line",
    category: "branding",
  },
  {
    image: "https://images.unsplash.com/photo-1600132806370-bf17e65e942f",
    title: "Modern Package Design",
    description: "Minimalist packaging design for premium skincare products",
    category: "graphics",
  },
  {
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead",
    title: "Character Illustrations",
    description: "Series of custom character illustrations for a children's book",
    category: "photography",
  },
  {
    image: "https://images.unsplash.com/photo-1634942537034-2531766767d1",
    title: "Tech Startup Rebrand",
    description: "Complete rebranding project for an AI startup",
    category: "branding",
  },
  {
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c",
    title: "Social Media Kit",
    description: "Comprehensive social media graphics package",
    category: "graphics",
  },
  {
    image: "https://images.unsplash.com/photo-1618005198919-d3d4b5a92ead",
    title: "Editorial Illustrations",
    description: "Custom illustrations for a magazine article series",
    category: "photography",
  },
];

interface PortfolioGridProps {
  activeCategory: string;
}

export function PortfolioGrid({ activeCategory }: PortfolioGridProps) {
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = portfolioItems.filter(
    (item) => item.category === activeCategory
  );

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="wait">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => setSelectedItem(item)}
              className="cursor-pointer"
            >
              <PortfolioCard {...item} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {selectedItem && (
          <PortfolioModal
            item={selectedItem}
            onClose={() => setSelectedItem(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
