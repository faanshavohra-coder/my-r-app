"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Play, Lightbulb, Terminal, Check, X, Loader2 } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"

const Editor = dynamic(
  () => import("@monaco-editor/react").then((mod) => mod.default),
  { 
    ssr: false,
    loading: () => (
      <div className="h-full flex items-center justify-center bg-editor-bg">
        <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
      </div>
    )
  }
)

interface CodeLabProps {
  initialCode: string
  hint?: string
  expectedOutput?: string
  onRunCode: (code: string) => Promise<{ output: string; success: boolean }>
  onSuccess?: () => void
  className?: string
}

export function CodeLab({ 
  initialCode, 
  hint, 
  expectedOutput,
  onRunCode,
  onSuccess,
  className 
}: CodeLabProps) {
  const [code, setCode] = useState(initialCode)
  const [output, setOutput] = useState<string>("")
  const [isRunning, setIsRunning] = useState(false)
  const [showHint, setShowHint] = useState(false)
  const [result, setResult] = useState<"success" | "error" | null>(null)

  const handleRunCode = async () => {
    setIsRunning(true)
    setResult(null)
    setOutput("")
    
    try {
      const response = await onRunCode(code)
      setOutput(response.output)
      setResult(response.success ? "success" : "error")
      
      if (response.success && onSuccess) {
        setTimeout(onSuccess, 500)
      }
    } catch (error) {
      setOutput(`Error: ${error instanceof Error ? error.message : "Unknown error"}`)
      setResult("error")
    } finally {
      setIsRunning(false)
    }
  }

  return (
    <div className={cn("flex flex-col bg-editor-bg", className)}>
      {/* Lab header */}
      <div className="px-4 py-3 border-b border-sidebar-border bg-sidebar">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wider text-sidebar-foreground">
              The Lab
            </span>
          </div>
          <span className="text-xs text-muted-foreground font-mono">R Console</span>
        </div>
      </div>

      {/* Code editor */}
      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          defaultLanguage="r"
          value={code}
          onChange={(value) => setCode(value || "")}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            fontFamily: "'Geist Mono', 'Fira Code', monospace",
            lineNumbers: "on",
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 16, bottom: 16 },
            tabSize: 2,
            wordWrap: "on",
            renderLineHighlight: "line",
            cursorBlinking: "smooth",
            smoothScrolling: true,
          }}
        />
      </div>

      {/* Action bar */}
      <div className="px-4 py-3 border-y border-sidebar-border bg-sidebar flex items-center gap-3">
        <Button 
          onClick={handleRunCode}
          disabled={isRunning}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium"
          size="sm"
        >
          {isRunning ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Play className="w-4 h-4 mr-2" />
          )}
          Run Code
        </Button>
        
        {hint && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowHint(!showHint)}
            className="border-sidebar-border text-sidebar-foreground hover:bg-sidebar-accent"
          >
            <Lightbulb className="w-4 h-4 mr-2" />
            {showHint ? "Hide Hint" : "Get Hint"}
          </Button>
        )}

        {result && (
          <div className={cn(
            "ml-auto flex items-center gap-2 text-sm font-medium",
            result === "success" ? "text-success" : "text-destructive"
          )}>
            {result === "success" ? (
              <>
                <Check className="w-4 h-4" />
                <span>Correct!</span>
              </>
            ) : (
              <>
                <X className="w-4 h-4" />
                <span>Try again</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Hint panel */}
      {showHint && hint && (
        <div className="px-4 py-3 bg-warning/10 border-b border-warning/20">
          <div className="flex items-start gap-2">
            <Lightbulb className="w-4 h-4 text-warning mt-0.5" />
            <p className="text-sm text-sidebar-foreground">{hint}</p>
          </div>
        </div>
      )}

      {/* Console output */}
      <div className="h-32 bg-console-bg border-t border-sidebar-border">
        <div className="px-3 py-2 border-b border-sidebar-border/50">
          <span className="text-xs font-mono text-muted-foreground">Console Output</span>
        </div>
        <ScrollArea className="h-[calc(100%-32px)]">
          <pre className="p-3 text-sm font-mono text-editor-foreground whitespace-pre-wrap">
            {output || <span className="text-muted-foreground italic">{">"} Run your code to see output here...</span>}
          </pre>
        </ScrollArea>
      </div>
    </div>
  )
}
