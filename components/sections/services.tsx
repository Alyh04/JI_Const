"use client";

import React from "react";
import { motion } from "framer-motion";
import { HardHat, Home, Hammer, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const serviceCards = [
  {
    icon: HardHat,
    title: "Gros Œuvre / Bâtiment",
    desc: "Béton armé, fondations, murs porteurs et travaux de gros œuvre pour des structures durables.",
    image: "/Gros%20%C5%92uvre%20%20B%C3%A2timent.jpg",
  },
  {
    icon: Home,
    title: "Conception de Bungalows",
    desc: "Réalisation de bungalows modernes clés en main, avec ossature métallique ou bois durable.",
    image: "/Bungalows.jpg",
  },
  {
    icon: Hammer,
    title: "Charpente & Maçonnerie",
    desc: "Travaux de couverture, toiture, charpentes traditionnelles et pose de dalles de béton.",
    image: "/Ma%C3%A7onnerie.jpg",
  },
];

export function Services() {
  return (
    <section className="py-24 px-6 bg-neutral-50 dark:bg-neutral-950/20 w-full">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 mt-1">
            Nos Domaines d&apos;Intervention
          </h2>
          <p className="text-neutral-500 mt-3 text-sm md:text-base">
            Découvrez nos spécialités en BTP et structure de loisir haut de gamme.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {serviceCards.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="relative w-full pt-0 h-full">
                <div className="absolute inset-0 z-30 aspect-video bg-black/35 rounded-t-xl" />
                <Image
                  src={service.image}
                  alt={service.title}
                  width={800}
                  height={450}
                  className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40 rounded-t-xl"
                />
                <CardHeader>
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.desc}</CardDescription>
                </CardHeader>
                <CardFooter>
                  <Link href="/prestations" className="w-full">
                    <Button className="w-full">
                      En savoir plus <ArrowRight className="size-4" />
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
