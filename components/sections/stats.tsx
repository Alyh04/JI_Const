"use client"

import React from "react"
import { motion } from "framer-motion"
import { Award, CheckCircle, Users, HardHat } from "lucide-react"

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
]

export function Stats() {
  return (
    <section className="relative w-full overflow-hidden bg-[url('/brique.jpg')] bg-cover bg-center py-20 text-white before:absolute before:inset-0 before:bg-black/60">
      {/* Decorative background grid pattern */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:40px_40px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-10 md:gap-16 lg:grid-cols-4">
          {stats.map((stat, idx) => {
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="flex flex-col items-center gap-3 text-center"
              >
                <span className="text-3xl font-extrabold text-white md:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-1 text-xs font-semibold tracking-wider text-white/80 uppercase md:text-sm">
                  {stat.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
