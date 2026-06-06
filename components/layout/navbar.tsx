"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Home, Briefcase, Mail } from "lucide-react";
import { TubelightNavbar } from "@/components/ui/tubelight-navbar";

// Using dynamic alias or custom icons
import { LayoutGrid, ClipboardList } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Accueil", url: "/", icon: Home },
    { name: "Prestations", url: "/prestations", icon: LayoutGrid },
    { name: "Bungalows", url: "/bungalows", icon: Briefcase },
    { name: "Devis", url: "/devis", icon: ClipboardList },
    { name: "Contact", url: "/contact", icon: Mail },
  ];

  return <TubelightNavbar items={navItems} activeUrl={pathname} />;
}
