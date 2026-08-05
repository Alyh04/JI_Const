import React from "react"
import { ContactForm } from "@/components/forms/contact-form"

export default function ContactPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-white px-6 py-20">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 h-full w-full object-cover"
        >
          <source src="/bg.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" />
      </div>
      <div className="relative z-10 mx-auto max-w-3xl">
        {/* Form */}
        <div className="rounded-3xl border border-white/30 bg-white/20 p-8 shadow-lg backdrop-blur-xl md:p-12">
          <h2 className="mb-6 text-2xl font-bold text-white">Écrivez-nous</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
