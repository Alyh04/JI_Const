import React from "react"
import { DevisForm } from "@/components/forms/devis-form"

export default function DevisPage() {
  return (
    <div className="bg-white min-h-screen py-20 px-6 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/pourcentage.jpg')" }}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-3xl p-8 md:p-12 shadow-lg">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-white/70">
              Estimation Gratuite
            </span>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-2">
              Demande de Devis
            </h1>
            <p className="text-white/60 mt-2 text-sm md:text-base">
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
