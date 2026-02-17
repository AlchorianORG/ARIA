"use client"

import * as React from "react"
import * as ProgressPrimitive from "@radix-ui/react-progress"

import { cn } from "@/lib/utils"

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <div className="flex justify-center items-center gap-2">
      <ProgressPrimitive.Root
        data-slot="progress"
        className={cn(
          "bg-neutral-700 relative h-2 w-full overflow-hidden rounded-full ",
        )}
        {...props}
      >
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className={cn("bg-purple-800 h-full w-full flex-1 transition-all",className)}
          style={{ transform: `translateX(-${100 - (value || 0)}%)` }}
        />
      </ProgressPrimitive.Root>
      <p className="text-sm text-neutral-300">{value}%</p>
    </div>
  )
}

export { Progress }
