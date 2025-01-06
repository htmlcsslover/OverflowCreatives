"use client";

import Image from "next/image";
import { Card } from "@/components/ui/card";
import { motion } from "framer-motion";

interface PortfolioCardProps {
  image: string;
  title: string;
  description: string;
  category: string;
}

export function PortfolioCard({ image, title, description, category }: PortfolioCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="group relative overflow-hidden rounded-xl">
        <Image
          src={image}
          alt={title}
          width={600}
          height={400}
          className="w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <span className="inline-block px-3 py-1 bg-[#FE5900] text-white text-sm rounded-full mb-3">
              {category}
            </span>
            <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
            <p className="text-gray-200 text-sm">{description}</p>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}