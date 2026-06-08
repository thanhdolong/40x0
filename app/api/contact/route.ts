import { NextResponse } from "next/server";

export const runtime = "nodejs";

type Payload = {
  name?: string;
  email?: string;
  goal?: string;
  message?: string;
  // honeypot — bots fill this, humans never see it
  company?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  let body: Payload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: silently accept (pretend success) so bots don't retry.
  if (body.company) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name || "").trim();
  const email = (body.email || "").trim();
  const goal = (body.goal || "").trim();
  const message = (body.message || "").trim();

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Please add your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Enter a valid email.";
  if (message.length < 10) errors.message = "Tell me a little more (10+ characters).";

  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  // Deliver via Resend if configured. Without a key (local/preview),
  // the submission validates and succeeds so the UX is fully testable.
  const apiKey = process.env.RESEND_API_KEY;
  if (apiKey) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.CONTACT_FROM || "40X0 Training <onboarding@resend.dev>",
          to: process.env.CONTACT_TO || "aj@40x0training.com",
          reply_to: email,
          subject: `New inquiry from ${name} — ${goal || "General"}`,
          text: `Name: ${name}\nEmail: ${email}\nGoal: ${goal}\n\n${message}`,
        }),
      });
      if (!res.ok) throw new Error(`Resend ${res.status}`);
    } catch (err) {
      console.error("Contact delivery failed:", err);
      return NextResponse.json(
        { ok: false, error: "Couldn't send right now — email aj@40x0training.com directly." },
        { status: 502 }
      );
    }
  } else {
    console.info("Contact submission (no RESEND_API_KEY set):", { name, email, goal });
  }

  return NextResponse.json({ ok: true });
}
