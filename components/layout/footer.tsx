"use client"

import React from "react"
import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"
import Image from "next/image"

const bricks = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  left: `${(i * 7.5) % 100}%`,
  delay: `${i * 0.7}s`,
  duration: `${4 + (i % 3) * 2}s`,
  size: 30 + (i % 3) * 15,
}))

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden border-t border-neutral-900 text-neutral-300">
      {/* Falling Bricks Animation Background */}
      <div className="absolute inset-0 z-0 bg-neutral-950">
        <style>{`
          @keyframes fall {
            0% { transform: translateY(-100%); opacity: 1; }
            80% { opacity: 0.8; }
            100% { transform: translateY(100vh); opacity: 0; }
          }
        `}</style>
        {bricks.map((brick) => (
          <div
            key={brick.id}
            className="absolute rounded-sm"
            style={{
              left: brick.left,
              top: 0,
              width: brick.size,
              height: brick.size * 0.5,
              backgroundImage: "url('/brique.jpg')",
              backgroundSize: "cover",
              animation: `fall ${brick.duration} linear ${brick.delay} infinite`,
              opacity: 0.4,
            }}
          />
        ))}
      </div>
      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-12 md:grid-cols-4">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="JI Construction"
              width={140}
              height={40}
              className="h-10 w-auto"
            />
            <span className="text-2xl font-extrabold text-white">
              JI Construction
            </span>
          </div>
          <p className="text-sm leading-relaxed text-neutral-500">
            Votre partenaire de confiance pour tous vos chantiers de BTP et la
            conception de bungalows modernes et haut de gamme.
          </p>
        </div>

        <div>
          <h4 className="mb-4 text-base font-bold tracking-wide text-white">
            JI Construction
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/" className="transition-colors hover:text-primary">
                Accueil
              </Link>
            </li>
            <li>
              <Link
                href="/prestations"
                className="transition-colors hover:text-primary"
              >
                Prestations BTP
              </Link>
            </li>
            <li>
              <Link
                href="/bungalows"
                className="transition-colors hover:text-primary"
              >
                Nos Bungalows
              </Link>
            </li>
            <li>
              <Link
                href="/devis"
                className="transition-colors hover:text-primary"
              >
                Demande de devis
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-primary"
              >
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-base font-bold tracking-wide text-white">
            Prestations
          </h4>
          <ul className="space-y-2 text-sm text-neutral-400">
            <li>Gros Œuvre / Maçonnerie</li>
            <li>Charpente & Couverture</li>
            <li>Conception de Bungalows</li>
            <li>Rénovation Clé en Main</li>
            <li>Aménagements Extérieurs</li>
          </ul>
        </div>

        <div className="flex flex-col gap-4 text-sm">
          <h4 className="text-base font-bold tracking-wide text-white">
            Contact direct
          </h4>
          <div className="flex items-center gap-2">
            <Phone className="size-4 shrink-0 text-primary" />
            <span>+33 (0)1 23 45 67 89</span>
          </div>
          <div className="flex items-center gap-2">
            <Mail className="size-4 shrink-0 text-primary" />
            <span>contact@jiconstruction.fr</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
            <span>128 Rue du Bâtiment, 75017 Paris, France</span>
          </div>
        </div>
      </div>
      <div className="relative z-10 border-t border-neutral-900 bg-neutral-950/80 py-6 text-center text-xs text-neutral-600">
        &copy; {new Date().getFullYear()} JI Construction. Tous droits réservés.
        Mentions Légales.
      </div>
    </footer>
  )
}
