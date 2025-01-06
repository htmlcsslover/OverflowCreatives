"use client";

import { useState, useEffect } from 'react';

export function useAutoCycle(items: string[], interval: number = 5000) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, interval);

    return () => clearInterval(timer);
  }, [isAutoPlaying, items.length, interval]);

  const pause = () => setIsAutoPlaying(false);
  const resume = () => setIsAutoPlaying(true);
  const setActive = (index: number) => {
    setActiveIndex(index);
    pause();
  };

  return {
    activeIndex,
    isAutoPlaying,
    pause,
    resume,
    setActive,
  };
}