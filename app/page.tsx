"use client"

import { PDFUpload } from "@/components/r-savant/pdf-upload"
import { Dashboard } from "@/components/r-savant/dashboard"
import { useLearningProgress } from "@/hooks/use-learning-progress"
import { Spinner } from "@/components/ui/spinner"

export default function RSavantPage() {
  const { 
    progress, 
    isLoading, 
    saveProgress, 
    initializeWithPdf, 
    hasExistingProgress 
  } = useLearningProgress()

  const handleUploadComplete = async (file: File) => {
    await initializeWithPdf(file.name)
  }

  // Show loading state while checking for existing progress
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Spinner className="h-8 w-8 text-primary" />
          <p className="text-muted-foreground">Loading your progress...</p>
        </div>
      </div>
    )
  }

  // Show PDF upload if no existing progress
  if (!hasExistingProgress) {
    return <PDFUpload onUploadComplete={handleUploadComplete} />
  }

  // Show dashboard with saved progress
  return (
    <Dashboard 
      initialProgress={progress!}
      onProgressChange={saveProgress}
    />
  )
}
