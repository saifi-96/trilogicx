"use client"

import React from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface LogoProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string
}

export function Logo({ className, ...props }: LogoProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-2 font-bold text-xl tracking-tight text-foreground select-none",
        className
      )}
      {...props}
    >
      <Image
        src="/logo.png"
        alt="Trilogicx Logo"
        width={32}
        height={32}
        className="h-8 w-8 object-contain"
        priority
      />
      <span>Trilogicx</span>
    </div>
  )
}
