"use client";

import React from "react";
import { motion } from "framer-motion";
import { HardHat, Home, Paintbrush, Hammer, Wrench, Compass } from "lucide-react";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";

const prestationCards: CardItem[] = [
  {
    id: "gros-oeuvre",
    title: "Gros Œuvre & Maçonnerie",
    description:
      "Fondations solides, élévation des murs et structures en béton armé. Nous assurons la pérennité de votre ouvrage.",
    imgSrc: "/Gros%20%C5%92uvre%20%20B%C3%A2timent.jpg",
    icon: <HardHat size={24} />,
    linkHref: "/devis",
  },
  {
    id: "charpente",
    title: "Charpente & Couverture",
    description:
      "Conception, pose et rénovation de charpentes traditionnelles ou modernes, et réalisation de toitures étanches.",
    imgSrc: "/Charpente.jpg",
    icon: <Home size={24} />,
    linkHref: "/devis",
  },
  {
    id: "renovation",
    title: "Rénovation & Second Œuvre",
    description:
      "Plâtrerie, peinture, revêtements de sols, isolation thermique et acoustique pour moderniser vos espaces existants.",
    imgSrc: "/R%C3%A9novation.jpg",
    icon: <Paintbrush size={24} />,
    linkHref: "/devis",
  },
  {
    id: "terrassement",
    title: "Terrassement & VRD",
    description:
      "Préparation des sols, fouilles, raccordements aux réseaux et aménagement des voies d'accès et parkings.",
    imgSrc: "/Terrassement.jpg",
    icon: <Hammer size={24} />,
    linkHref: "/devis",
  },
  {
    id: "exterieur",
    title: "Aménagements Extérieurs",
    description:
      "Piscines, terrasses en bois ou béton, murets de clôture et portails pour valoriser votre propriété.",
    imgSrc: "/Am%C3%A9nagements.jpg",
    icon: <Wrench size={24} />,
    linkHref: "/devis",
  },
  {
    id: "maitrise-oeuvre",
    title: "Suivi & Maîtrise d'Œuvre",
    description:
      "Accompagnement de A à Z : étude de faisabilité, dépôt de permis, planification et direction de chantier.",
    imgSrc:
      "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=1200&q=80",
    icon: <Compass size={24} />,
    linkHref: "/devis",
  },
];

export default function PrestationsPage() {
  return (
    <div className="bg-white min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-wider text-primary"
          >
            Nos Compétences
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold text-neutral-900 mt-2 tracking-tight"
          >
            Prestations BTP sur Mesure
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-500 mt-4 text-base md:text-lg"
          >
            JI Construction réalise tous vos projets de construction, de rénovation et d&apos;aménagement avec un savoir-faire d&apos;excellence.
          </motion.p>
        </div>

        <div className="flex justify-center">
          <ExpandingCards items={prestationCards} defaultActiveIndex={0} />
        </div>
      </div>
    </div>
  );
}
