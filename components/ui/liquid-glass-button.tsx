"use client"

import React from "react"
import { cn } from "@/lib/utils"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

// Metal button variations schema
const metalVariants = cva(
  "relative inline-flex items-center justify-center overflow-hidden rounded-xl border font-semibold shadow-md transition-all duration-300 active:translate-y-0.5",
  {
    variants: {
      color: {
        default:
          "border-neutral-700/50 bg-neutral-800 text-white shadow-neutral-900/10 hover:bg-neutral-900",
        primary:
          "border-primary/20 bg-primary text-white shadow-primary/20 hover:bg-primary/95",
        success:
          "border-emerald-500/20 bg-emerald-600 text-white shadow-emerald-500/15 hover:bg-emerald-700",
        error:
          "border-rose-500/20 bg-rose-600 text-white shadow-rose-500/15 hover:bg-rose-700",
        gold: "border-amber-400/30 bg-amber-500 font-bold text-neutral-950 shadow-amber-500/20 hover:bg-amber-600",
        bronze:
          "border-orange-700/40 bg-orange-800 text-white shadow-orange-800/20 hover:bg-orange-900",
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
)

export interface MetalButtonProps
  extends
    Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    VariantProps<typeof metalVariants> {
  asChild?: boolean
}

export const MetalButton = React.forwardRef<
  HTMLButtonElement,
  MetalButtonProps
>(({ className, color, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(metalVariants({ color, size, className }), "group/metal")}
      ref={ref}
      {...props}
    >
      {/* Shine highlight animation overlay */}
      <span className="absolute inset-0 h-full w-full -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent group-hover/metal:animate-[shimmer_1.5s_infinite]" />
      <span className="relative z-10">{props.children}</span>
    </Comp>
  )
})
MetalButton.displayName = "MetalButton"

// LiquidButton with glass & liquid organic layout
export interface LiquidButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string
  children: React.ReactNode
}

export function LiquidButton({
  className,
  children,
  ...props
}: LiquidButtonProps) {
  return (
    <button
      className={cn(
        "group/liquid relative overflow-hidden rounded-xl border border-primary/30 bg-white/40 px-8 py-4 font-semibold text-primary shadow-sm backdrop-blur-md transition-colors duration-500 hover:text-white dark:bg-neutral-900/40",
        className
      )}
      {...props}
    >
      {/* Liquid background shapes bubble expansion */}
      <span className="absolute inset-0 -z-10 h-full w-full -translate-y-full rounded-xl bg-primary transition-transform duration-500 ease-[cubic-bezier(0.85,0,0.15,1)] group-hover/liquid:translate-y-0" />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  )
}
