"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";

const TopBar = () => {
  return (
        <header className="sticky top-0 z-30 flex h-14 w-full items-center justify-between border-b border-neutral-800 bg-neutral-900 px-4 md:px-6">
      {/* Left: Profile Completion */}
      <div className="flex items-center gap-3">
        <span className="text-sm text-neutral-300">
          Profile Completion
        </span>
        <div className="w-40">
          <Progress value={80} />
        </div>
      </div>

      {/* Right: User Info */}
      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-neutral-200 md:block">
          Pranay
        </span>
        <Avatar className="h-8 w-8">
          <AvatarImage src="/avatar.png" />
          <AvatarFallback>PP</AvatarFallback>
        </Avatar>
      </div>
    </header>
  )
}

export default TopBar