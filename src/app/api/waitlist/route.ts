import { waitlistEntries } from "@/db/schema"
import { getDb } from "@/db"

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  const formData = await request.formData()
  const emailValue = formData.get("email")
  const honeypot = formData.get("_gotcha")

  if (honeypot) {
    return Response.json({ ok: true })
  }

  const email = typeof emailValue === "string" ? emailValue.trim().toLowerCase() : ""

  if (!EMAIL_PATTERN.test(email) || email.length > 320) {
    return Response.json({ ok: false, error: "Enter a valid email address." }, { status: 400 })
  }

  try {
    await getDb()
      .insert(waitlistEntries)
      .values({ email })
      .onConflictDoNothing({ target: waitlistEntries.email })

    return Response.json({ ok: true })
  } catch (error) {
    console.error("Waitlist registration failed", error instanceof Error ? error.name : "UnknownError")
    return Response.json(
      { ok: false, error: "We could not add you right now. Please try again soon." },
      { status: 503 },
    )
  }
}
