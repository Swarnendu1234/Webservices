"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Loader2, Sparkles } from "lucide-react"

export function AIWidget() {
  const [prompt, setPrompt] = useState("Give 3 specific ideas to grow a business audience this month.")
  const [answer, setAnswer] = useState<string>("")
  const [loading, setLoading] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setAnswer("")
    try {
      const res = await fetch("/api/generate-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      })
      const data = await res.json()
      setAnswer(data.text || "No response")
    } catch (err) {
      setAnswer("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="relative h-[520px] w-[420px] rounded-[24px] bg-surface-1/90 border border-border p-6 flex flex-col"
      aria-live="polite"
    >
      {/* badge */}
      <div className="absolute -top-7 left-1/2 -translate-x-1/2 size-14 rounded-full bg-surface-2 border border-border flex items-center justify-center">
        <div className="size-8 rounded-full bg-brand" />
      </div>

      <div className="mt-6 mb-3">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <Sparkles className="size-5 text-brand" />
          Ask Our AI
        </h3>
        <p className="text-sm text-muted-2 mt-1">Get quick ideas to grow your business.</p>
      </div>

      <form onSubmit={onSubmit} className="space-y-3">
        <label htmlFor="prompt" className="sr-only">
          Prompt
        </label>
        <Textarea
          id="prompt"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="bg-surface-2 border-border min-h-28 resize-none"
          placeholder="Ask anything about growth, strategy, or marketing…"
        />
        <Button
          type="submit"
          className="w-full bg-brand text-surface-2 hover:opacity-90"
          disabled={loading}
          aria-busy={loading}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 size-4 animate-spin" />
              Thinking…
            </>
          ) : (
            <>
              <Sparkles className="mr-2 size-4" />
              Generate ideas
            </>
          )}
        </Button>
      </form>

      <div className="mt-4 flex-1 overflow-auto rounded-xl bg-surface-2/70 p-4 text-sm leading-6">
        {answer ? (
          <div className="whitespace-pre-wrap">{answer}</div>
        ) : (
          <div className="text-muted-2">The response will appear here after you submit a prompt.</div>
        )}
      </div>
    </div>
  )
}
