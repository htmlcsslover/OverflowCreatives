"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Palette, PenTool, Layers, CameraIcon } from "lucide-react";

export const categories = [
  {
    id: "branding",
    label: "Full Branding",
    icon: <Layers className="w-4 h-4" />,
    color: "#FE5900",
  },
  {
    id: "graphics",
    label: "Graphics Design",
    icon: <Palette className="w-4 h-4" />,
    color: "#FF006E",
  },
  {
    id: "photography",
    label: "Product Photography",
    icon: <CameraIcon className="w-4 h-4" />,
    color: "#B8FF02",
  },
];

interface CategoryButtonsProps {
  activeCategory: string;
  onSelect: (id: string) => void;
  isAutoPlaying: boolean;
}

export function CategoryButtons({ activeCategory, onSelect, isAutoPlaying }: CategoryButtonsProps) {
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-12">
      {categories.map((category) => {
        const isActive = activeCategory === category.id;
        const buttonStyle = isActive ? {
          backgroundColor: category.color,
          color: category.id === "photography" ? "black" : "white"
        } : {};

        return (
          <div key={category.id} className="relative">
            <Button
              variant={isActive ? "default" : "outline"}
              className="gap-2"
              style={buttonStyle}
              onClick={() => onSelect(category.id)}
            >
              {category.icon}
              {category.label}
            </Button>
            {isActive && isAutoPlaying && (
              <motion.div
                className="absolute bottom-0 left-0 h-0.5"
                style={{ backgroundColor: category.color }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, repeat: Infinity }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}