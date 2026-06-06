"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {

  return (
    <section className="relative min-h-[95vh] flex flex-col items-center justify-center bg-neutral-900 text-white overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Logo - Top Left */}
      <div className="absolute top-0 left-0 z-10 w-full max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center gap-2">
          <Image src="/logo.png" alt="JI Construction" width={140} height={40} className="h-10 w-auto" />
        </div>
      </div>

      {/* Hero Central Text Body */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">
        <div className="flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.08]"
          >
            JI Construction
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-neutral-300 text-sm md:text-lg leading-relaxed font-light max-w-2xl"
          >
            Nous concevons et bâtissons des complexes tertiaires, bureaux haut de gamme et bungalows de prestige adaptés à vos ambitions commerciales.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
