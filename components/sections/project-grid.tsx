"use client"

import React from "react"
import Image from "next/image"
import Link from "next/link"

export function ProjectShowcaseGrid() {
  const cards = [
    {
      id: 1,
      title: "Bureaux et Commerces",
      category: "Espaces professionnels",
      description:
        "Locaux professionnels et espaces de bureaux haut de gamme adaptés à vos activités.",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800",
      buttonText: "En savoir plus",
    },
    {
      id: 2,
      title: "Commerces et Boutiques",
      category: "Espaces professionnels",
      description:
        "Espaces commerciaux en centre-ville. Agencements pratiques pour une fréquentation optimale.",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
      buttonText: "Nous contacter",
    },
    {
      id: 3,
      title: "Nos Projets",
      category: "Espaces professionnels",
      description:
        "Projets d'architecture commerciale moderne et prestigieuse.",
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=800",
      buttonText: "Nous contacter",
    },
  ]

  return (
    <section className="flex w-full flex-col gap-20 bg-white px-6 py-24">
      {/* 3-card listings showcase grid */}
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-12">
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900">
            Nos Réalisations Commerciales
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.id}
              className="group relative flex flex-col overflow-hidden rounded-[32px] border border-neutral-100 bg-[url('/brique.jpg')] bg-cover bg-center shadow-sm transition-all duration-500 before:absolute before:inset-0 before:z-0 before:bg-black/60 hover:shadow-xl"
            >
              {/* Aspect ratio matching the tall structural photo preview */}
              <div className="relative z-10 aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-103"
                />
              </div>

              <div className="relative z-10 flex flex-col gap-3 p-8">
                <div>
                  <span className="font-sans text-xs text-white/70">
                    {card.category}
                  </span>
                  <h3 className="mt-1 text-xl font-bold text-white">
                    {card.title}
                  </h3>
                </div>
                <p className="mb-4 text-sm leading-relaxed text-white/80">
                  {card.description}
                </p>

                <Link href="/contact" className="mt-auto">
                  <button className="flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/20 px-6 py-3 text-xs font-semibold text-white backdrop-blur-sm transition-all hover:bg-white/30">
                    <span>{card.buttonText}</span>
                  </button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Horizontal detailed search block */}
      <div className="mx-auto w-full max-w-7xl px-4">
        <div className="flex flex-col items-center gap-12 rounded-[40px] border border-neutral-100/80 bg-neutral-50 p-8 md:p-12 lg:flex-row">
          {/* Rounded structural image side */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[32px] shadow-lg lg:w-1/2">
            <Image
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800"
              alt="Immeuble de bureaux moderne"
              fill
              className="object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="flex w-full flex-col gap-6 lg:w-1/2">
            <h3 className="text-3xl leading-tight font-extrabold text-neutral-900">
              Découvrez Nos Projets de Bureaux et Commerces
            </h3>
            <p className="text-sm leading-relaxed text-neutral-500">
              Consultez notre base de chantiers tertiaires et configurations
              commerciales locales. Obtenez de l&apos;aide auprès de nos experts
              BTP certifiés.
            </p>

            <div className="flex flex-col gap-1 border-t border-neutral-200/60 pt-4">
              <span className="text-2xl font-extrabold text-primary">
                1,402
              </span>
              <span className="text-xs font-medium text-neutral-400">
                Bureaux et bungalows déjà livrés en Europe
              </span>
            </div>

            <Link href="/devis" className="mt-2">
              <button className="rounded-full bg-primary px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary/20 transition-colors hover:bg-primary/95">
                Demander un devis
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
