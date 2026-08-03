"use client"

import { useState, type FormEvent } from "react"
import { Check, LoaderCircle } from "lucide-react"

import { Button } from "@/components/ui/button"

type WaitlistResponse = {
  ok?: boolean
  error?: string
}

export function WaitlistForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [message, setMessage] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget

    if (!form.reportValidity()) return

    setStatus("submitting")
    setMessage("")

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
      const data = (await response.json()) as WaitlistResponse

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "We could not add you right now. Please try again.")
      }

      setStatus("success")
      form.reset()
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.")
      setStatus("error")
    }
  }

  if (status === "success") {
    return (
      <section
        data-waitlist-success
        className="mx-auto flex w-full max-w-xl flex-col items-center gap-3 rounded-2xl border border-white/50 bg-white/80 px-5 py-5 text-center shadow-xl shadow-black/10 backdrop-blur-md"
        aria-live="polite"
      >
        <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check aria-hidden="true" />
        </span>
        <h2 className="text-base font-semibold tracking-tight sm:text-lg">Thank you for joining the early waitlist. We’ll notify you soon.</h2>
      </section>
    )
  }

  const isSubmitting = status === "submitting"

  return (
    <form
      className="relative mx-auto w-full max-w-[640px]"
      action="/api/waitlist"
      method="POST"
      onSubmit={handleSubmit}
    >
      <div className="flex w-full flex-col gap-2 sm:flex-row sm:gap-3">
        <div className="relative min-w-0 flex-1">
          <label className="sr-only" htmlFor="waitlist-email">
            Email address
          </label>
          <input
            id="waitlist-email"
            className="waitlist-email-input h-14 min-h-14 w-full border border-input outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-describedby="waitlist-message"
            aria-invalid={status === "error"}
            disabled={isSubmitting}
            required
          />
          <p
            id="waitlist-message"
            className="absolute top-full mt-1 w-full text-sm text-destructive"
            aria-live="polite"
          >
            {message}
          </p>
        </div>
        <Button className="h-14 min-h-14 px-7 text-base sm:min-w-50" type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : null}
          {isSubmitting ? "Joining…" : "Join Waitlist"}
        </Button>
      </div>
      <input className="hidden" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    </form>
  )
}
