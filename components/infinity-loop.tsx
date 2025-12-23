"use client"

import { cn } from "@/lib/utils"

interface InfinityLoopProps {
  className?: string
  primaryColor?: string
  secondaryColor?: string
}

export function InfinityLoop({ className, primaryColor = "#7B3F8D", secondaryColor = "#E84370" }: InfinityLoopProps) {
  return (
    <svg viewBox="0 0 400 300" className={cn("w-full h-full", className)} xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="infinityGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: primaryColor, stopOpacity: 1 }} />
          <stop offset="100%" style={{ stopColor: secondaryColor, stopOpacity: 1 }} />
        </linearGradient>
      </defs>
      <path
        d="M 50 150 Q 50 50, 150 50 T 250 150 Q 250 250, 150 250 T 50 150 Z M 250 150 Q 250 50, 350 50 T 450 150 Q 450 250, 350 250 T 250 150 Z"
        fill="none"
        stroke="url(#infinityGradient)"
        strokeWidth="60"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-[pulse_3s_ease-in-out_infinite]"
      />
    </svg>
  )
}
