"use client"

import { cn } from "@/lib/utils"
import { ScrollArea } from "@/components/ui/scroll-area"
import { BookOpen, Lightbulb, AlertCircle } from "lucide-react"

interface LessonContentProps {
  title: string
  content: ContentBlock[]
  className?: string
}

type ContentBlock = 
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string; level: 2 | 3 }
  | { type: "definition"; term: string; definition: string }
  | { type: "tip"; text: string }
  | { type: "warning"; text: string }
  | { type: "code"; code: string; language: string }

function DefinitionBox({ term, definition }: { term: string; definition: string }) {
  return (
    <div className="border-l-2 border-primary bg-primary/5 p-4 my-4">
      <div className="flex items-start gap-3">
        <BookOpen className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="font-semibold text-foreground mb-1">Key Definition: {term}</h4>
          <p className="text-muted-foreground font-serif leading-relaxed">{definition}</p>
        </div>
      </div>
    </div>
  )
}

function TipBox({ text }: { text: string }) {
  return (
    <div className="border-l-2 border-success bg-success/5 p-4 my-4">
      <div className="flex items-start gap-3">
        <Lightbulb className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="font-semibold text-foreground mb-1">Stat Tip</h4>
          <p className="text-muted-foreground font-serif leading-relaxed">{text}</p>
        </div>
      </div>
    </div>
  )
}

function WarningBox({ text }: { text: string }) {
  return (
    <div className="border-l-2 border-warning bg-warning/10 p-4 my-4">
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-warning mt-0.5 flex-shrink-0" />
        <div>
          <h4 className="font-semibold text-foreground mb-1">Important Note</h4>
          <p className="text-muted-foreground font-serif leading-relaxed">{text}</p>
        </div>
      </div>
    </div>
  )
}

function CodeBlock({ code, language }: { code: string; language: string }) {
  return (
    <div className="my-4 rounded overflow-hidden border border-border">
      <div className="bg-muted px-3 py-1 border-b border-border">
        <span className="text-xs font-mono text-muted-foreground">{language}</span>
      </div>
      <pre className="bg-editor-bg p-4 overflow-x-auto">
        <code className="text-sm font-mono text-editor-foreground">{code}</code>
      </pre>
    </div>
  )
}

export function LessonContent({ title, content, className }: LessonContentProps) {
  return (
    <div className={cn("flex-1 bg-card border-r border-border", className)}>
      <ScrollArea className="h-full">
        <div className="max-w-2xl mx-auto px-8 py-8">
          {/* Chapter header */}
          <div className="mb-8 pb-6 border-b border-border">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary mb-2 block">
              The Library
            </span>
            <h1 className="text-3xl font-serif font-bold text-foreground text-balance">
              {title}
            </h1>
          </div>

          {/* Content blocks */}
          <div className="prose-slate">
            {content.map((block, index) => {
              switch (block.type) {
                case "paragraph":
                  return (
                    <p key={index} className="font-serif text-foreground leading-relaxed mb-4 text-base">
                      {block.text}
                    </p>
                  )
                case "heading":
                  if (block.level === 2) {
                    return (
                      <h2 key={index} className="font-serif text-2xl font-bold text-foreground mt-8 mb-4">
                        {block.text}
                      </h2>
                    )
                  }
                  return (
                    <h3 key={index} className="font-serif text-xl font-semibold text-foreground mt-6 mb-3">
                      {block.text}
                    </h3>
                  )
                case "definition":
                  return <DefinitionBox key={index} term={block.term} definition={block.definition} />
                case "tip":
                  return <TipBox key={index} text={block.text} />
                case "warning":
                  return <WarningBox key={index} text={block.text} />
                case "code":
                  return <CodeBlock key={index} code={block.code} language={block.language} />
                default:
                  return null
              }
            })}
          </div>
        </div>
      </ScrollArea>
    </div>
  )
}
