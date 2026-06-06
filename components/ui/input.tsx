import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-primary text-sm bg-white w-full",
        className
      )}
      {...props}
    />
  )
}

export { Input }
