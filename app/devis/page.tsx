import React from "react"
import { DevisForm } from "@/components/forms/devis-form"

export default function DevisPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white px-6 py-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/pourcentage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="relative z-10 mx-auto max-w-3xl">
        <div className="rounded-3xl border border-white/30 bg-white/20 p-8 shadow-lg backdrop-blur-xl md:p-12">
          <div className="mb-10 text-center">
            <span className="text-xs font-bold tracking-wider text-white/70 uppercase">
              Estimation Gratuite
            </span>
            <h1 className="mt-2 text-3xl font-extrabold text-white md:text-4xl">
              Demande de Devis
            </h1>
            <p className="mt-2 text-sm text-white/60 md:text-base">
              Remplissez ce formulaire pour recevoir une estimation de vos
              travaux.
            </p>
          </div>
          <DevisForm />
        </div>
      </div>
    </div>
  )
}
