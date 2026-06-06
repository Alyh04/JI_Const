"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export interface TestimonialItem {
  id: number;
  name: string;
  designation: string;
  quote: string;
  src: string;
}

interface CircularTestimonialsProps {
  items: TestimonialItem[];
}

export function CircularTestimonials({ items }: CircularTestimonialsProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const currentItem = items[selectedIndex];
  const radius = 120; // Radius of circular arrangement

  return (
    <div className="flex flex-col lg:flex-row items-center justify-center gap-16 py-12 max-w-5xl mx-auto px-6">
      {/* Circle of Icons/Images */}
      <div className="relative w-[300px] h-[300px] flex items-center justify-center">
        {/* Decorative inner circle */}
        <div className="absolute w-[240px] h-[240px] border border-dashed border-neutral-200 dark:border-neutral-800 rounded-full animate-[spin_120s_linear_infinite]" />

        {items.map((item, index) => {
          const angle = (index / items.length) * 2 * Math.PI;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          const isSelected = index === selectedIndex;

          return (
            <motion.button
              key={item.id}
              onClick={() => setSelectedIndex(index)}
              className="absolute focus:outline-none z-10"
              style={{
                left: `calc(50% + ${x}px - 28px)`,
                top: `calc(50% + ${y}px - 28px)`,
              }}
              whileHover={{ scale: 1.15 }}
              animate={{
                scale: isSelected ? 1.25 : 1,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
            >
              <div
                className={`relative w-14 h-14 rounded-full overflow-hidden p-0.5 transition-all duration-300 ${
                  isSelected
                    ? "ring-2 ring-primary ring-offset-2 bg-primary"
                    : "ring-1 ring-neutral-300/50 hover:ring-primary/60 bg-white"
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.name}
                  width={56}
                  height={56}
                  className="rounded-full object-cover w-full h-full"
                />
              </div>
            </motion.button>
          );
        })}

        {/* Central visual indicator */}
        <div className="w-20 h-20 rounded-full bg-primary/5 dark:bg-primary/10 border border-primary/20 flex items-center justify-center backdrop-blur-sm">
          <span className="text-primary font-bold text-xl">JI</span>
        </div>
      </div>

      {/* Main Testimonial/Project Card content */}
      <div className="flex-1 min-h-[220px] flex flex-col justify-center text-center lg:text-left bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900 p-8 rounded-3xl relative overflow-hidden">
        {/* Glow behind content */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentItem.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-300 italic mb-6 leading-relaxed">
              &ldquo;{currentItem.quote}&rdquo;
            </p>
            <div>
              <h4 className="font-bold text-lg text-neutral-900 dark:text-neutral-100">
                {currentItem.name}
              </h4>
              <p className="text-sm text-primary font-semibold uppercase tracking-wider mt-1">
                {currentItem.designation}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
