"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react"
import { LiquidButton } from "@/components/ui/liquid-glass-button"

export function BungalowsPreview() {
  return (
    <section className="w-full bg-white px-6 py-24">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 lg:flex-row">
        {/* Left Side Info */}
        <div className="order-2 flex w-full flex-col gap-6 lg:order-1 lg:w-1/2">
          <div>
            <h2 className="mt-1 text-3xl font-extrabold text-neutral-900 md:text-4xl">
              Des Bungalows Modernes Clés en Main
            </h2>
          </div>
          <p className="leading-relaxed text-neutral-500">
            Nous concevons et assemblons des bungalows haut de gamme, isolés et
            prêts à habiter. Conçus pour durer, ils allient esthétisme
            contemporain et respect de l&apos;environnement.
          </p>

          <ul className="space-y-3">
            {[
              "Structure en acier galvanisé durable",
              "Isolation thermique et phonique haute performance",
              "Finitions personnalisables (bois, bardage, composites)",
              "Installation rapide sur plots ou dalle béton en quelques jours",
            ].map((feature, idx) => (
              <li
                key={idx}
                className="flex items-center gap-3 text-sm font-semibold text-neutral-700"
              >
                <CheckCircle2 className="size-5 shrink-0 text-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4">
            <Link href="/bungalows">
              <LiquidButton>
                Voir tous nos modèles <ArrowRight className="size-4" />
              </LiquidButton>
            </Link>
          </div>
        </div>

        {/* Right Side Image Showcase */}
        <div className="relative order-1 aspect-[4/3] w-full overflow-hidden rounded-3xl border border-neutral-100 shadow-xl lg:order-2 lg:w-1/2">
          <Image
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200"
            alt="Bungalow Le Lodge"
            fill
            className="object-cover"
          />
          <div className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full border border-neutral-200/50 bg-white/90 px-3 py-1.5 text-xs font-bold text-neutral-900 shadow-sm backdrop-blur-md">
            <Sparkles className="size-3.5 text-amber-500" />
            <span>Modèle Signature Lodge</span>
          </div>
        </div>
      </div>
    </section>
  )
}
