"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface TubelightNavbarProps {
  items: NavItem[];
  activeUrl?: string;
  className?: string;
}

export function TubelightNavbar({ items, activeUrl, className }: TubelightNavbarProps) {
  const [activeTab, setActiveTab] = useState(activeUrl || "/");
  const [prevActiveUrl, setPrevActiveUrl] = useState(activeUrl);
  const [isMobile, setIsMobile] = useState(false);

  if (activeUrl !== prevActiveUrl) {
    setPrevActiveUrl(activeUrl);
    if (activeUrl) {
      setActiveTab(activeUrl);
    }
  }

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className={cn(
        "fixed bottom-4 left-1/2 -translate-x-1/2 z-50 md:top-6 md:bottom-auto transition-all duration-300",
        className
      )}
    >
      <div className="flex items-center gap-1.5 bg-white/70 dark:bg-neutral-900/70 backdrop-blur-lg border border-neutral-200/50 dark:border-neutral-800/50 px-3 py-2 rounded-full shadow-lg shadow-neutral-100/10 dark:shadow-none">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.url;

          return (
            <Link
              key={item.name}
              href={item.url}
              onClick={() => setActiveTab(item.url)}
              className={cn(
                "relative flex items-center justify-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300",
                isActive
                  ? "text-primary dark:text-primary"
                  : "text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-neutral-100 dark:bg-neutral-800 rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                >
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-primary rounded-full shadow-[0_1px_8px_rgba(196,90,45,0.8)]" />
                </motion.div>
              )}
              <Icon className="size-4 shrink-0" />
              {!isMobile && <span>{item.name}</span>}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
