"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, CheckCircle, Users, HardHat } from "lucide-react";

const stats = [
  {
    icon: HardHat,
    value: "15+",
    label: "Années d'expérience",
  },
  {
    icon: CheckCircle,
    value: "250+",
    label: "Chantiers livrés",
  },
  {
    icon: Users,
    value: "100%",
    label: "Clients satisfaits",
  },
  {
    icon: Award,
    value: "10 ans",
    label: "Garantie décennale",
  },
];

export function Stats() {
  return (
    <section className="py-20 text-white w-full relative overflow-hidden bg-[url('/brique.jpg')] bg-cover bg-center before:absolute before:inset-0 before:bg-black/60">
      {/* Decorative background grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 md:gap-16">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center text-center gap-3"
              >
                <span className="text-3xl md:text-5xl font-extrabold text-white">
                  {stat.value}
                </span>
                <span className="text-xs md:text-sm text-white/80 font-semibold tracking-wider uppercase mt-1">
                  {stat.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
