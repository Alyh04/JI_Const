"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

// Metal button variations schema
const metalVariants = cva(
  "relative inline-flex items-center justify-center font-semibold rounded-xl overflow-hidden border transition-all duration-300 shadow-md active:translate-y-0.5",
  {
    variants: {
      color: {
        default:
          "bg-neutral-800 hover:bg-neutral-900 text-white border-neutral-700/50 shadow-neutral-900/10",
        primary:
          "bg-primary hover:bg-primary/95 text-white border-primary/20 shadow-primary/20",
        success:
          "bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-500/20 shadow-emerald-500/15",
        error:
          "bg-rose-600 hover:bg-rose-700 text-white border-rose-500/20 shadow-rose-500/15",
        gold:
          "bg-amber-500 hover:bg-amber-600 text-neutral-950 border-amber-400/30 font-bold shadow-amber-500/20",
        bronze:
          "bg-orange-800 hover:bg-orange-900 text-white border-orange-700/40 shadow-orange-800/20",
      },
      size: {
        default: "px-6 py-3 text-sm",
        sm: "px-4 py-2 text-xs",
        lg: "px-8 py-4 text-base",
      },
    },
    defaultVariants: {
      color: "default",
      size: "default",
    },
  }
);

export interface MetalButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    VariantProps<typeof metalVariants> {
  asChild?: boolean;
}

export const MetalButton = React.forwardRef<HTMLButtonElement, MetalButtonProps>(
  ({ className, color, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(metalVariants({ color, size, className }), "group/metal")}
        ref={ref}
        {...props}
      >
        {/* Shine highlight animation overlay */}
        <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/metal:animate-[shimmer_1.5s_infinite]" />
        <span className="relative z-10">{props.children}</span>
      </Comp>
    );
  }
);
MetalButton.displayName = "MetalButton";

// LiquidButton with glass & liquid organic layout
export interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children: React.ReactNode;
}

export function LiquidButton({ className, children, ...props }: LiquidButtonProps) {
  return (
    <button
      className={cn(
        "relative overflow-hidden group/liquid px-8 py-4 font-semibold text-primary border border-primary/30 rounded-xl bg-white/40 dark:bg-neutral-900/40 backdrop-blur-md hover:text-white transition-colors duration-500 shadow-sm",
        className
      )}
      {...props}
    >
      {/* Liquid background shapes bubble expansion */}
      <span className="absolute inset-0 w-full h-full bg-primary -translate-y-full group-hover/liquid:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)] -z-10 rounded-xl" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
