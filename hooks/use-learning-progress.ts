"use client"

import { useEffect, useState, useCallback } from "react"
import { createClient } from "@/lib/supabase/client"

export interface ModuleLesson {
  id: string
  title: string
  mastery: number
  isLocked: boolean
  isActive: boolean
}

export interface Module {
  id: string
  title: string
  icon?: string
  lessons: ModuleLesson[]
}

export interface LearningProgress {
  sessionId: string
  currentLesson: string
  xp: number
  level: number
  streak: number
  modules: Module[]
  pdfName: string | null
}

const SESSION_KEY = "r-savant-session-id"

// Generate a unique session ID
function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`
}

// Get or create session ID from localStorage
function getSessionId(): string {
  if (typeof window === "undefined") return ""
  
  let sessionId = localStorage.getItem(SESSION_KEY)
  if (!sessionId) {
    sessionId = generateSessionId()
    localStorage.setItem(SESSION_KEY, sessionId)
  }
  return sessionId
}

// Default modules structure
export const DEFAULT_MODULES: Module[] = [
  {
    id: "1",
    title: "R Fundamentals",
    icon: "BookOpen",
    lessons: [
      { id: "1-1", title: "Introduction to R", mastery: 100, isLocked: false, isActive: false },
      { id: "1-2", title: "R Environment Setup", mastery: 100, isLocked: false, isActive: false },
      { id: "1-3", title: "Basic R Syntax", mastery: 0, isLocked: false, isActive: true },
      { id: "1-4", title: "Variables & Types", mastery: 0, isLocked: true, isActive: false },
    ]
  },
  {
    id: "2",
    title: "Data Structures",
    icon: "Database",
    lessons: [
      { id: "2-1", title: "Vectors", mastery: 0, isLocked: true, isActive: false },
      { id: "2-2", title: "Lists", mastery: 0, isLocked: true, isActive: false },
      { id: "2-3", title: "Data Frames", mastery: 0, isLocked: true, isActive: false },
      { id: "2-4", title: "Matrices", mastery: 0, isLocked: true, isActive: false },
    ]
  },
  {
    id: "3",
    title: "Statistical Analysis",
    icon: "BarChart3",
    lessons: [
      { id: "3-1", title: "Descriptive Statistics", mastery: 0, isLocked: true, isActive: false },
      { id: "3-2", title: "Hypothesis Testing", mastery: 0, isLocked: true, isActive: false },
      { id: "3-3", title: "Regression Analysis", mastery: 0, isLocked: true, isActive: false },
    ]
  }
]

export function useLearningProgress() {
  const [progress, setProgress] = useState<LearningProgress | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load progress from database
  const loadProgress = useCallback(async () => {
    const sessionId = getSessionId()
    if (!sessionId) {
      setIsLoading(false)
      return
    }

    try {
      const supabase = createClient()
      const { data, error: fetchError } = await supabase
        .from("learning_progress")
        .select("*")
        .eq("session_id", sessionId)
        .single()

      if (fetchError && fetchError.code !== "PGRST116") {
        // PGRST116 = no rows returned (new user)
        throw fetchError
      }

      if (data) {
        setProgress({
          sessionId: data.session_id,
          currentLesson: data.current_lesson,
          xp: data.xp,
          level: data.level,
          streak: data.streak,
          modules: data.modules_data as Module[],
          pdfName: data.pdf_name
        })
      }
    } catch (err) {
      console.error("Failed to load progress:", err)
      setError("Failed to load your progress")
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Save progress to database
  const saveProgress = useCallback(async (newProgress: Partial<LearningProgress>) => {
    const sessionId = getSessionId()
    if (!sessionId) return

    const currentProgress = progress || {
      sessionId,
      currentLesson: "1-3",
      xp: 0,
      level: 1,
      streak: 0,
      modules: DEFAULT_MODULES,
      pdfName: null
    }

    const updatedProgress = { ...currentProgress, ...newProgress }

    try {
      const supabase = createClient()
      const { error: upsertError } = await supabase
        .from("learning_progress")
        .upsert({
          session_id: sessionId,
          current_lesson: updatedProgress.currentLesson,
          xp: updatedProgress.xp,
          level: updatedProgress.level,
          streak: updatedProgress.streak,
          modules_data: updatedProgress.modules,
          pdf_name: updatedProgress.pdfName,
          updated_at: new Date().toISOString()
        }, {
          onConflict: "session_id"
        })

      if (upsertError) throw upsertError

      setProgress(updatedProgress)
    } catch (err) {
      console.error("Failed to save progress:", err)
      setError("Failed to save your progress")
    }
  }, [progress])

  // Initialize new user with PDF
  const initializeWithPdf = useCallback(async (pdfName: string) => {
    const sessionId = getSessionId()
    if (!sessionId) return

    const initialProgress: LearningProgress = {
      sessionId,
      currentLesson: "1-3",
      xp: 0,
      level: 1,
      streak: 1,
      modules: DEFAULT_MODULES,
      pdfName
    }

    try {
      const supabase = createClient()
      const { error: insertError } = await supabase
        .from("learning_progress")
        .upsert({
          session_id: sessionId,
          current_lesson: initialProgress.currentLesson,
          xp: initialProgress.xp,
          level: initialProgress.level,
          streak: initialProgress.streak,
          modules_data: initialProgress.modules,
          pdf_name: initialProgress.pdfName,
          updated_at: new Date().toISOString()
        }, {
          onConflict: "session_id"
        })

      if (insertError) throw insertError

      setProgress(initialProgress)
    } catch (err) {
      console.error("Failed to initialize progress:", err)
      setError("Failed to initialize your learning journey")
    }
  }, [])

  // Reset progress (for testing/debugging)
  const resetProgress = useCallback(async () => {
    const sessionId = getSessionId()
    if (!sessionId) return

    try {
      const supabase = createClient()
      await supabase
        .from("learning_progress")
        .delete()
        .eq("session_id", sessionId)

      localStorage.removeItem(SESSION_KEY)
      setProgress(null)
    } catch (err) {
      console.error("Failed to reset progress:", err)
    }
  }, [])

  useEffect(() => {
    loadProgress()
  }, [loadProgress])

  return {
    progress,
    isLoading,
    error,
    saveProgress,
    initializeWithPdf,
    resetProgress,
    hasExistingProgress: !!progress?.pdfName
  }
}
