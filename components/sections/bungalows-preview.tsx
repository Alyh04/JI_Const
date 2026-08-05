"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { LiquidButton } from "@/components/ui/liquid-glass-button";

export function BungalowsPreview() {
  return (
    <section className="py-24 px-6 bg-white w-full">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
        {/* Left Side Info */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 order-2 lg:order-1">
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mt-1">
              Des Bungalows Modernes Clés en Main
            </h2>
          </div>
          <p className="text-neutral-500 leading-relaxed">
            Nous concevons et assemblons des bungalows haut de gamme, isolés et prêts à habiter. Conçus pour durer, ils allient esthétisme contemporain et respect de l&apos;environnement.
          </p>

          <ul className="space-y-3">
            {[
              "Structure en acier galvanisé durable",
              "Isolation thermique et phonique haute performance",
              "Finitions personnalisables (bois, bardage, composites)",
              "Installation rapide sur plots ou dalle béton en quelques jours"
            ].map((feature, idx) => (
              <li key={idx} className="flex items-center gap-3 text-neutral-700 text-sm font-semibold">
                <CheckCircle2 className="size-5 text-primary shrink-0" />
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
        <div className="w-full lg:w-1/2 aspect-[4/3] relative rounded-3xl overflow-hidden shadow-xl border border-neutral-100 order-1 lg:order-2">
          <Image
            src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200"
            alt="Bungalow Le Lodge"
            fill
            className="object-cover"
          />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full border border-neutral-200/50 flex items-center gap-1.5 text-xs font-bold text-neutral-900 shadow-sm">
            <Sparkles className="size-3.5 text-amber-500" />
            <span>Modèle Signature Lodge</span>
          </div>
        </div>
      </div>
    </section>
  );
}
