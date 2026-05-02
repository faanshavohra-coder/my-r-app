"use client"

import { cn } from "@/lib/utils"
import { Flame, ChevronRight, Lock } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

interface Lesson {
  id: string
  title: string
  mastery: number // 0-100
  isLocked: boolean
  isActive: boolean
}

interface Module {
  id: string
  title: string
  lessons: Lesson[]
}

interface SyllabusSidebarProps {
  modules: Module[]
  streak: number
  onLessonSelect: (lessonId: string) => void
  className?: string
}

function MasteryIcon({ mastery }: { mastery: number }) {
  const filled = mastery >= 100
  const partial = mastery > 0 && mastery < 100
  
  return (
    <div className="relative w-5 h-5 flex-shrink-0">
      <svg viewBox="0 0 20 20" className="w-5 h-5">
        {/* Background circle */}
        <circle
          cx="10"
          cy="10"
          r="8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="text-sidebar-accent"
        />
        {/* Progress arc */}
        {partial && (
          <circle
            cx="10"
            cy="10"
            r="8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray={`${(mastery / 100) * 50.27} 50.27`}
            strokeLinecap="round"
            transform="rotate(-90 10 10)"
            className="text-sidebar-primary"
          />
        )}
        {/* Filled circle for complete */}
        {filled && (
          <circle
            cx="10"
            cy="10"
            r="6"
            className="fill-sidebar-primary animate-mastery-pulse"
          />
        )}
      </svg>
    </div>
  )
}

export function SyllabusSidebar({ modules, streak, onLessonSelect, className }: SyllabusSidebarProps) {
  return (
    <aside className={cn(
      "w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-full",
      className
    )}>
      {/* Header with streak */}
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-red-500 rounded flex items-center justify-center">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold text-sidebar-foreground">{streak}</span>
            <span className="text-xs text-muted-foreground ml-1">day streak</span>
          </div>
        </div>
        <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Course Syllabus
        </h2>
      </div>

      {/* Scrollable modules list */}
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-4">
          {modules.map((module) => (
            <div key={module.id}>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground px-2 mb-2">
                {module.title}
              </h3>
              <div className="space-y-1">
                {module.lessons.map((lesson) => (
                  <button
                    key={lesson.id}
                    onClick={() => !lesson.isLocked && onLessonSelect(lesson.id)}
                    disabled={lesson.isLocked}
                    className={cn(
                      "w-full flex items-center gap-2 px-2 py-2 rounded text-left text-sm transition-colors",
                      lesson.isActive && "bg-sidebar-accent text-sidebar-accent-foreground",
                      !lesson.isActive && !lesson.isLocked && "hover:bg-sidebar-accent/50 text-sidebar-foreground",
                      lesson.isLocked && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    {lesson.isLocked ? (
                      <Lock className="w-4 h-4 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <MasteryIcon mastery={lesson.mastery} />
                    )}
                    <span className="truncate flex-1">{lesson.title}</span>
                    {lesson.isActive && (
                      <ChevronRight className="w-4 h-4 text-sidebar-primary flex-shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </aside>
  )
}
