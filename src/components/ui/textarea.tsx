
import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        `
        flex w-full resize-y
        min-h-35
        rounded-md border
        bg-neutral-900 text-neutral-100
        border-neutral-800
        px-3 py-3
        text-sm shadow-sm
        placeholder:text-neutral-500

        transition-[border-color,box-shadow]
        outline-none

        focus-visible:border-neutral-600
        focus-visible:ring-2 focus-visible:ring-neutral-700

        aria-invalid:border-destructive
        aria-invalid:ring-destructive/30

        disabled:cursor-not-allowed
        disabled:opacity-50
        `,
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
