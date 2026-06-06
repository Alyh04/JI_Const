"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function ProjectShowcaseGrid() {
  const cards = [
    {
      id: 1,
      title: "Bureaux et Commerces",
      category: "Espaces professionnels",
      description: "Locaux professionnels et espaces de bureaux haut de gamme adaptés à vos activités.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      buttonText: "En savoir plus",
    },
    {
      id: 2,
      title: "Commerces et Boutiques",
      category: "Espaces professionnels",
      description: "Espaces commerciaux en centre-ville. Agencements pratiques pour une fréquentation optimale.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
      buttonText: "Nous contacter",
    },
    {
      id: 3,
      title: "Nos Projets",
      category: "Espaces professionnels",
      description: "Projets d'architecture commerciale moderne et prestigieuse.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      buttonText: "Nous contacter",
    },
  ];

  return (
    <section className="py-24 px-6 bg-white w-full flex flex-col gap-20">
      
      {/* 3-card listings showcase grid */}
      <div className="max-w-7xl mx-auto w-full">
        <div className="mb-12">
          <h2 className="text-3xl font-extrabold text-neutral-900 tracking-tight">
            Nos Réalisations Commerciales
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card) => (
            <div
              key={card.id}
              className="bg-[url('/brique.jpg')] bg-cover bg-center rounded-[32px] overflow-hidden border border-neutral-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group relative before:absolute before:inset-0 before:bg-black/60 before:z-0"
            >
              {/* Aspect ratio matching the tall structural photo preview */}
              <div className="relative aspect-[4/3] w-full overflow-hidden z-10">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover group-hover:scale-103 transition-transform duration-700"
                />
              </div>

              <div className="p-8 flex flex-col gap-3 relative z-10">
                <div>
                  <span className="text-xs text-white/70 font-sans">{card.category}</span>
                  <h3 className="text-xl font-bold text-white mt-1">{card.title}</h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">{card.description}</p>
                
                <Link href="/contact" className="mt-auto">
                  <button className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white border border-white/30 font-semibold text-xs px-6 py-3 rounded-2xl flex items-center justify-center gap-2 transition-all">
                    <span>{card.buttonText}</span>
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Horizontal detailed search block */}
      <div className="max-w-7xl mx-auto w-full px-4">
        <div className="bg-neutral-50 border border-neutral-100/80 rounded-[40px] p-8 md:p-12 flex flex-col lg:flex-row items-center gap-12">
          
          {/* Rounded structural image side */}
          <div className="w-full lg:w-1/2 aspect-[16/10] relative rounded-[32px] overflow-hidden shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
              alt="Immeuble de bureaux moderne"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col gap-6">
            <h3 className="text-3xl font-extrabold text-neutral-900 leading-tight">
              Découvrez Nos Projets de Bureaux et Commerces
            </h3>
            <p className="text-neutral-500 text-sm leading-relaxed">
              Consultez notre base de chantiers tertiaires et configurations commerciales locales. Obtenez de l'aide auprès de nos experts BTP certifiés.
            </p>

            <div className="flex flex-col gap-1 border-t border-neutral-200/60 pt-4">
              <span className="text-2xl font-extrabold text-primary">1,402</span>
              <span className="text-xs text-neutral-400 font-medium">Bureaux et bungalows déjà livrés en Europe</span>
            </div>

            <Link href="/devis" className="mt-2">
              <button className="bg-primary hover:bg-primary/95 text-white font-bold text-sm px-8 py-3.5 rounded-full transition-colors shadow-lg shadow-primary/20">
                Demander un devis
              </button>
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}
