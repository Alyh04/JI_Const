"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

export interface GalleryItem {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
}

interface Gallery4Props {
  title: string;
  subtitle?: string;
  items: GalleryItem[];
}

export function Gallery4({ title, subtitle, items }: Gallery4Props) {
  return (
    <div className="w-full py-16 px-4 md:px-8 max-w-7xl mx-auto overflow-hidden">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-primary">JI Construction</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-neutral-900 dark:text-neutral-50 mt-1">
            {title}
          </h2>
          {subtitle && (
            <p className="text-neutral-500 mt-2 max-w-xl text-sm md:text-base">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full relative"
      >
        <CarouselContent className="-ml-4">
          {items.map((item) => (
            <CarouselItem key={item.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="group relative overflow-hidden rounded-2xl border border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950 aspect-[4/3]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority={item.id <= 3}
                />
                
                {/* Visual shade gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-85" />
                
                {/* Details layout */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                  <h3 className="text-xl font-bold tracking-tight">{item.title}</h3>
                  <p className="text-sm text-neutral-200 mt-1 line-clamp-2">{item.description}</p>
                  
                  <Link
                    href={item.link}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:text-primary-foreground/90 transition-colors mt-4 self-start"
                  >
                    Voir le projet <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        
        {/* Navigation arrows position */}
        <div className="flex justify-end gap-2 mt-6">
          <CarouselPrevious className="static translate-y-0" />
          <CarouselNext className="static translate-y-0" />
        </div>
      </Carousel>
    </div>
  );
}
