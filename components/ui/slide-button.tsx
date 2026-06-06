"use client";

import React, { useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SlideButtonProps {
  onSuccess?: () => void;
  className?: string;
  text?: string;
  successText?: string;
}

export function SlideButton({
  onSuccess,
  className,
  text = "Glissez pour envoyer",
  successText = "Envoyé avec succès !",
}: SlideButtonProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const containerRef = useRef<HTMLDivElement>(null);
  const dragX = useMotionValue(0);

  // Maximum drag distance is computed relative to container size.
  // We'll map the motion value to opacity and colors.
  const handleDragEnd = async () => {
    const containerWidth = containerRef.current?.offsetWidth || 300;
    const buttonWidth = 56;
    const threshold = containerWidth - buttonWidth - 16;

    if (dragX.get() >= threshold - 10) {
      setStatus("loading");
      // Simulate API submit call
      setTimeout(() => {
        setStatus("success");
        onSuccess?.();
      }, 1500);
    } else {
      // Reset position
      dragX.set(0);
    }
  };

  // Convert dragX to background gradients and opacities
  const opacity = useTransform(dragX, [0, 200], [1, 0]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full max-w-sm h-14 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-full p-1.5 flex items-center justify-between overflow-hidden select-none transition-all duration-300",
        status === "success" && "border-green-500 bg-green-50 dark:bg-green-950/20",
        className
      )}
    >
      {/* Background fill based on status or drag */}
      {status === "idle" && (
        <span
          className="absolute inset-0 bg-primary/10 origin-left -z-10"
          style={{
            transform: `scaleX(${dragX.get() / 300})`,
          }}
        />
      )}

      {/* Sliding text */}
      <motion.span
        style={{ opacity: status === "idle" ? opacity : 1 }}
        className={cn(
          "w-full text-center text-sm font-medium pr-12 transition-colors",
          status === "idle" && "text-neutral-500 dark:text-neutral-400",
          status === "loading" && "text-primary animate-pulse",
          status === "success" && "text-green-600 dark:text-green-400 font-semibold"
        )}
      >
        {status === "idle" && text}
        {status === "loading" && "Envoi en cours..."}
        {status === "success" && successText}
      </motion.span>

      {/* Draggable button */}
      {status === "idle" && (
        <motion.div
          drag="x"
          dragConstraints={{ left: 0, right: 280 }}
          dragElastic={{ left: 0, right: 0.1 }}
          dragMomentum={false}
          onDragEnd={handleDragEnd}
          style={{ x: dragX }}
          className="absolute left-1.5 w-11 h-11 bg-primary text-white rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing shadow-md hover:bg-primary/95 transition-colors"
        >
          <ArrowRight className="size-5" />
        </motion.div>
      )}

      {/* Loading state button */}
      {status === "loading" && (
        <div className="absolute right-1.5 w-11 h-11 bg-primary text-white rounded-full flex items-center justify-center">
          <Loader2 className="size-5 animate-spin" />
        </div>
      )}

      {/* Success state button */}
      {status === "success" && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="absolute right-1.5 w-11 h-11 bg-green-500 text-white rounded-full flex items-center justify-center"
        >
          <Check className="size-5" />
        </motion.div>
      )}
    </div>
  );
}
