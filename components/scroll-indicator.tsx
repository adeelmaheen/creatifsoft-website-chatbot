"use client"

import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface ScrollIndicatorProps {
  text?: string
  className?: string
}

export function ScrollIndicator({ text = "Scroll Down To Be Amazed", className }: ScrollIndicatorProps) {
  const handleScroll = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    })
  }

  return (
    <button
      onClick={handleScroll}
      className={cn(
        "flex flex-col items-center gap-2 text-sm font-medium hover:opacity-80 transition-opacity",
        className,
      )}
      aria-label="Scroll down"
    >
      <span>{text}</span>
      <ChevronDown className="w-6 h-6 animate-bounce" />
    </button>
  )
}
