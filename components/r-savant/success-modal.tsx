"use client"

import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Award, Zap, ChevronRight, Sparkles } from "lucide-react"

interface SuccessModalProps {
  open: boolean
  onClose: () => void
  onNextLesson: () => void
  lessonTitle: string
  xpEarned: number
  badgeName?: string
  badgeDescription?: string
}

export function SuccessModal({
  open,
  onClose,
  onNextLesson,
  lessonTitle,
  xpEarned,
  badgeName = "Researcher",
  badgeDescription = "Completed a lesson with excellence"
}: SuccessModalProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent showCloseButton={false} className="sm:max-w-md border-border bg-card p-0 overflow-hidden">
        <DialogTitle className="sr-only">Lesson Complete</DialogTitle>
        <DialogDescription className="sr-only">
          You completed {lessonTitle} and earned {xpEarned} XP
        </DialogDescription>
        {/* Header with celebration */}
        <div className="bg-gradient-to-br from-primary to-accent p-8 text-center relative overflow-hidden">
          {/* Sparkle decorations */}
          <Sparkles className="absolute top-4 left-4 w-6 h-6 text-white/30 animate-pulse" />
          <Sparkles className="absolute bottom-6 right-6 w-4 h-4 text-white/20 animate-pulse" />
          <Sparkles className="absolute top-8 right-8 w-5 h-5 text-white/25 animate-pulse" />
          
          {/* Badge */}
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-4 backdrop-blur-sm border border-white/30">
            <Award className="w-10 h-10 text-white" />
          </div>
          
          <h2 className="text-2xl font-serif font-bold text-white mb-2">
            Lesson Complete!
          </h2>
          <p className="text-white/80 text-sm">
            {lessonTitle}
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Badge earned */}
          <div className="flex items-center gap-4 p-4 bg-muted rounded border border-border">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{badgeName} Badge</h3>
              <p className="text-sm text-muted-foreground">{badgeDescription}</p>
            </div>
          </div>

          {/* XP earned */}
          <div className="flex items-center justify-between p-4 bg-primary/10 rounded border border-primary/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-semibold text-foreground">Experience Earned</span>
            </div>
            <span className="text-2xl font-bold text-primary">+{xpEarned} XP</span>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 border-border"
              onClick={onClose}
            >
              Review Lesson
            </Button>
            <Button
              className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={onNextLesson}
            >
              Next Lesson
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
