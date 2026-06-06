import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:border-primary text-sm bg-white w-full resize-none",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
