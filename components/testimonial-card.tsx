"use client";

import Image from "next/image";
import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";

interface TestimonialCardProps {
  name: string;
  company: string;
  avatar: string;
  text: string;
}

export function TestimonialCard({ name, company, avatar, text }: TestimonialCardProps) {
  return (
    <Card className="p-6 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center mb-4">
        <Image
          src={avatar}
          alt={name}
          width={48}
          height={48}
          className="rounded-full"
        />
        <div className="ml-4">
          <h4 className="font-bold">{name}</h4>
          <p className="text-sm text-gray-600">{company}</p>
        </div>
      </div>
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 text-[#FE5900] fill-current"
          />
        ))}
      </div>
      <p className="text-gray-600">{text}</p>
    </Card>
  );
}