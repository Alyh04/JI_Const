"use client"

import React from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Sparkles, Ruler } from "lucide-react"
import { MetalButton } from "@/components/ui/liquid-glass-button"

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
]

export default function BungalowsPage() {
  return (
    <div className="min-h-screen bg-white px-6 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-2 text-4xl font-extrabold tracking-tight text-neutral-900 md:text-5xl"
          >
            Bungalows & Chalets Design
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-4 text-base text-neutral-500 md:text-lg"
          >
            Conçus avec des matériaux durables et une isolation thermique
            renforcée pour un confort absolu toute l&apos;année.
          </motion.p>
        </div>

        {/* List of Models */}
        <div className="flex flex-col gap-20">
          {bungalows.map((bungalow, index) => (
            <div
              key={index}
              className={`flex flex-col items-center gap-12 lg:flex-row ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-neutral-100 shadow-xl lg:w-1/2">
                <Image
                  src={bungalow.img}
                  alt={bungalow.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text Info */}
              <div className="flex w-full flex-col gap-6 lg:w-1/2">
                <div>
                  <span className="text-sm font-semibold tracking-wide text-primary uppercase">
                    Disponible immédiatement
                  </span>
                  <h2 className="mt-1 text-3xl font-bold text-neutral-900">
                    {bungalow.name}
                  </h2>
                </div>

                <div className="flex gap-6 border-y border-neutral-100 py-2">
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Ruler className="size-4 text-primary" />
                    <span className="text-sm font-medium">{bungalow.size}</span>
                  </div>
                  <div className="flex items-center gap-2 text-neutral-600">
                    <Sparkles className="size-4 text-primary" />
                    <span className="text-sm font-medium">
                      {bungalow.rooms}
                    </span>
                  </div>
                </div>

                <p className="leading-relaxed text-neutral-500">
                  {bungalow.desc}
                </p>

                <div className="mt-2 flex flex-wrap gap-4">
                  <Link href="/devis">
                    <MetalButton color="primary">
                      Configurer ce modèle
                    </MetalButton>
                  </Link>
                  <Link href="/contact">
                    <MetalButton color="default">
                      Fiche technique (PDF)
                    </MetalButton>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
