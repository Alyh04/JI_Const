import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "w-full resize-none rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm focus:border-primary focus:outline-none",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
