"use client";

import {
  Calendar,
  Clock,
  Users,
  Palette,
  Zap,
  MessageSquare,
} from "lucide-react";
import { FeatureCard } from "./feature-card";

// Feature list
export const features = [
  {
    icon: Users,
    title: "Dedicated Team",
    description: "Work with designers who understand your brand inside out",
  },
  {
    icon: Clock,
    title: "Fast Turnaround",
    description: "Get your designs within 48 hours, guaranteed",
  },
  {
    icon: Calendar,
    title: "Unlimited Requests",
    description: "Submit as many design requests as you need",
  },
  {
    icon: Palette,
    title: "Brand Consistency",
    description: "Maintain perfect brand consistency across all designs",
  },
  {
    icon: Zap,
    title: "Quick Iterations",
    description: "Unlimited revisions until you're 100% satisfied",
  },
  {
    icon: MessageSquare,
    title: "Direct Communication",
    description: "Chat directly with your design team anytime",
  },
];

// Grid component for displaying features
interface FeaturesGridProps {
  activeIndex: number;
  currentColor: string;
}

export function FeaturesGrid({ activeIndex, currentColor }: FeaturesGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {features.map((feature, index) => (
        <FeatureCard
          key={feature.title}
          icon={feature.icon}
          title={feature.title}
          description={feature.description}
          isActive={index === activeIndex}
          currentColor={currentColor} // Pass the active color
        />
      ))}
    </div>
  );
}
