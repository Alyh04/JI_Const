"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Shield, Sparkles, Ruler, Trees } from "lucide-react";
import { MetalButton } from "@/components/ui/liquid-glass-button";

const bungalows = [
  {
    name: "Modèle L'Horizon",
    size: "45 m²",
    rooms: "T2 (1 chambre + Salon)",
    desc: "Un bungalow compact au design contemporain ultra optimisé, idéal pour une suite d'invités ou un gîte haut de gamme.",
    img: "https://images.unsplash.com/photo-1549693578-d683be217e58?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Modèle Le Lodge",
    size: "65 m²",
    rooms: "T3 (2 chambres + Salon)",
    desc: "Parfait équilibre entre nature et modernité, avec de larges baies vitrées et une terrasse couverte de 20 m² intégrée.",
    img: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=800",
  },
  {
    name: "Modèle L'Oasis Loft",
    size: "90 m²",
    rooms: "T4 (3 chambres + Mezzanine)",
    desc: "Notre modèle signature d'exception. Un véritable loft en bois et structure métallique avec double hauteur sous plafond.",
    img: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&q=80&w=800",
  },
];

export default function BungalowsPage() {
  return (
    <div className="bg-white min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-neutral-900 mt-2 tracking-tight"
          >
            Bungalows & Chalets Design
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-500 mt-4 text-base md:text-lg"
          >
            Conçus avec des matériaux durables et une isolation thermique renforcée pour un confort absolu toute l'année.
          </motion.p>
        </div>

        {/* List of Models */}
        <div className="flex flex-col gap-20">
          {bungalows.map((bungalow, index) => (
            <div
              key={index}
              className={`flex flex-col lg:flex-row gap-12 items-center ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image Container */}
              <div className="w-full lg:w-1/2 aspect-[16/10] relative rounded-3xl overflow-hidden shadow-xl border border-neutral-100">
                <Image
                  src={bungalow.img}
                  alt={bungalow.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text Info */}
              <div className="w-full lg:w-1/2 flex flex-col gap-6">
                <div>
                  <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                    Disponible immédiatement
                  </span>
                  <h2 className="text-3xl font-bold text-neutral-900 mt-1">{bungalow.name}</h2>
                </div>

                <div className="flex gap-6 py-2 border-y border-neutral-100">
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Ruler className="size-4 text-primary" />
                    <span className="text-sm font-medium">{bungalow.size}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Sparkles className="size-4 text-primary" />
                    <span className="text-sm font-medium">{bungalow.rooms}</span>
                  </div>
                </div>

                <p className="text-neutral-500 leading-relaxed">{bungalow.desc}</p>

                <div className="flex flex-wrap gap-4 mt-2">
                  <Link href="/devis">
                    <MetalButton color="primary">Configurer ce modèle</MetalButton>
                  </Link>
                  <Link href="/contact">
                    <MetalButton color="default">Fiche technique (PDF)</MetalButton>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
