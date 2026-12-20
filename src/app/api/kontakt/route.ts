import { NextResponse } from "next/server";
import { CONTACT_EMAIL } from "@/lib/site";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_MESSAGE_LENGTH = 5000;

/**
 * Kontaktformulär via Resend. Utan RESEND_API_KEY svarar routen 503 och
 * klienten faller tillbaka på en mailto-länk.
 */
export async function POST(request: Request) {
  let body: { name?: unknown; email?: unknown; message?: unknown; subject?: unknown };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "Ogiltig JSON" }, { status: 400 });
  }

  if (!body || typeof body !== "object") return NextResponse.json({ ok: false }, { status: 400 });
  const subject =
    typeof body.subject === "string"
      ? body.subject
          .replace(/[\r\n]+/g, " ")
          .trim()
          .slice(0, 140)
      : "";
  const name =
    typeof body.name === "string"
      ? body.name
          .replace(/[\r\n]+/g, " ")
          .trim()
          .slice(0, 200)
      : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message =
    typeof body.message === "string" ? body.message.trim().slice(0, MAX_MESSAGE_LENGTH) : "";

  if (!name || !message || !EMAIL_RE.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Namn, giltig e-post och meddelande krävs" },
      { status: 400 },
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (!resendKey) {
    return NextResponse.json({ ok: false, fallback: "mailto" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.RESEND_FROM ?? `Rickard Javanainen <onboarding@resend.dev>`,
      to: [CONTACT_EMAIL],
      reply_to: email,
      subject: subject || `Kontaktformulär: ${name}`,
      text: `Ämne: ${subject}\nFrån: ${name} <${email}>\n\n${message}`,
    }),
  });

  if (!res.ok) {
    console.error("[kontakt] Resend-fel:", res.status, await res.text());
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
