"use client";

import React from "react";
import Link from "next/link";

export function CTA() {
  return (
    <section className="py-16 px-6 bg-neutral-950 text-white w-full relative overflow-hidden">
      {/* Glow highlight behind contents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8 relative z-10">
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Prêt à concrétiser votre projet ?
        </h2>

        <Link
          href="/contact"
          className="bg-primary hover:bg-primary/90 text-white font-bold text-sm px-8 py-3.5 rounded-full transition-colors shadow-lg shadow-primary/20"
        >
          Contactez-nous
        </Link>
      </div>
    </section>
  );
}
