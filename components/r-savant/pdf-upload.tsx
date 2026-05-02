"use client"

import { useState, useCallback } from "react"
import { cn } from "@/lib/utils"
import { FileText, Upload, Scan, CheckCircle, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PDFUploadProps {
  onUploadComplete: (file: File) => void
  className?: string
}

type UploadState = "idle" | "dragging" | "scanning" | "complete"

export function PDFUpload({ onUploadComplete, className }: PDFUploadProps) {
  const [state, setState] = useState<UploadState>("idle")
  const [fileName, setFileName] = useState<string>("")
  const [progress, setProgress] = useState(0)

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setState("dragging")
  }, [])

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setState("idle")
  }, [])

  const simulateScanning = useCallback((file: File) => {
    setState("scanning")
    setFileName(file.name)
    setProgress(0)

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setState("complete")
          setTimeout(() => {
            onUploadComplete(file)
          }, 1000)
          return 100
        }
        return prev + 2
      })
    }, 50)
  }, [onUploadComplete])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file && file.type === "application/pdf") {
      simulateScanning(file)
    }
  }, [simulateScanning])

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === "application/pdf") {
      simulateScanning(file)
    }
  }, [simulateScanning])

  return (
    <div className={cn(
      "min-h-screen bg-background flex items-center justify-center p-8",
      className
    )}>
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-serif font-bold text-foreground mb-3">
            R-Savant
          </h1>
          <p className="text-muted-foreground text-lg">
            Upload your R documentation to begin your learning journey
          </p>
        </div>

        {/* Upload area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={cn(
            "relative border-2 border-dashed rounded bg-card p-12 transition-all duration-300",
            state === "idle" && "border-border hover:border-primary/50 hover:bg-primary/5",
            state === "dragging" && "border-primary bg-primary/10 scale-[1.02]",
            state === "scanning" && "border-primary bg-card",
            state === "complete" && "border-success bg-success/10"
          )}
        >
          {state === "idle" && (
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-muted rounded flex items-center justify-center">
                <FileText className="w-10 h-10 text-muted-foreground" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Drop your PDF here
              </h2>
              <p className="text-muted-foreground mb-6">
                or click to browse your files
              </p>
              <label>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileInput}
                  className="sr-only"
                />
                <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer">
                  <span>
                    <Upload className="w-4 h-4 mr-2" />
                    Browse Files
                  </span>
                </Button>
              </label>
            </div>
          )}

          {state === "dragging" && (
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary/20 rounded flex items-center justify-center animate-pulse">
                <Upload className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-xl font-semibold text-primary">
                Drop to upload
              </h2>
            </div>
          )}

          {state === "scanning" && (
            <div className="text-center">
              {/* Scanning animation container */}
              <div className="w-32 h-40 mx-auto mb-6 relative bg-muted rounded overflow-hidden border border-border">
                {/* PDF icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <FileText className="w-12 h-12 text-muted-foreground" />
                </div>
                {/* Scanning laser */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent animate-scan" />
                </div>
                {/* Glow effect */}
                <div 
                  className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent"
                  style={{ height: `${progress}%` }}
                />
              </div>
              
              <div className="flex items-center justify-center gap-2 mb-3">
                <Scan className="w-5 h-5 text-primary animate-pulse" />
                <h2 className="text-xl font-semibold text-foreground">
                  AI analyzing R documentation...
                </h2>
              </div>
              
              <p className="text-sm text-muted-foreground mb-4">{fileName}</p>
              
              {/* Progress bar */}
              <div className="w-64 mx-auto h-1 bg-muted rounded overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-100"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-2">{progress}%</p>
            </div>
          )}

          {state === "complete" && (
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-success/20 rounded-full flex items-center justify-center">
                <CheckCircle className="w-12 h-12 text-success" />
              </div>
              <h2 className="text-xl font-semibold text-foreground mb-2">
                Analysis Complete!
              </h2>
              <p className="text-muted-foreground mb-4">
                Preparing your personalized curriculum...
              </p>
              <Loader2 className="w-6 h-6 mx-auto text-primary animate-spin" />
            </div>
          )}
        </div>

        {/* Features preview */}
        {state === "idle" && (
          <div className="mt-12 grid grid-cols-3 gap-6">
            {[
              { title: "Interactive Lessons", desc: "Learn by doing with real R code" },
              { title: "AI-Powered Analysis", desc: "Content extracted from your materials" },
              { title: "Progress Tracking", desc: "Earn XP and unlock achievements" },
            ].map((feature, i) => (
              <div key={i} className="text-center p-4">
                <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
