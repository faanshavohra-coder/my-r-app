"use client"

import { Progress } from "@/components/ui/progress"
import { Zap } from "lucide-react"

interface XPProgressBarProps {
  currentXP: number
  maxXP: number
  level: number
}

export function XPProgressBar({ currentXP, maxXP, level }: XPProgressBarProps) {
  const percentage = (currentXP / maxXP) * 100

  return (
    <div className="w-full bg-sidebar border-b border-sidebar-border px-4 py-2">
      <div className="flex items-center gap-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-7 h-7 bg-primary rounded text-primary-foreground">
            <Zap className="w-4 h-4" />
          </div>
          <span className="text-sm font-medium text-sidebar-foreground">
            Level {level}
          </span>
        </div>
        <div className="flex-1 max-w-md">
          <Progress 
            value={percentage} 
            className="h-2 bg-sidebar-accent [&>[data-slot=progress-indicator]]:bg-gradient-to-r [&>[data-slot=progress-indicator]]:from-primary [&>[data-slot=progress-indicator]]:to-accent" 
          />
        </div>
        <span className="text-xs text-muted-foreground font-mono">
          {currentXP.toLocaleString()} / {maxXP.toLocaleString()} XP
        </span>
      </div>
    </div>
  )
}
