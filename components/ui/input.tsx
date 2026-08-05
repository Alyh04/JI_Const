import * as React from "react"
import { cn } from "@/lib/utils"

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(
        "w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none",
        className
      )}
      {...props}
    />
  )
}

export { Input }
