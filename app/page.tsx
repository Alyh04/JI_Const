"use client";

import React from "react";
import { Hero } from "@/components/sections/hero";
import { ProjectShowcaseGrid } from "@/components/sections/project-grid";
import { Services } from "@/components/sections/services";
import { BungalowsPreview } from "@/components/sections/bungalows-preview";
import { Stats } from "@/components/sections/stats";

export default function HomePage() {
  return (
    <div className="w-full">
      {/* 1. Hero Block */}
      <Hero />

      {/* 2. Most Viewed Grid (Mockup section) */}
      <ProjectShowcaseGrid />

      {/* 3. Company key numbers */}
      <Stats />

      {/* 4. Services List */}
      <Services />

      {/* 5. Bungalows details presentation */}
      <BungalowsPreview />
    </div>
  );
}
