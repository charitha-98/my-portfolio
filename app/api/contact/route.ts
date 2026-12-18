import { NextRequest, NextResponse } from "next/server";
import crypto from "node:crypto";

const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 5;
const contactRateStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  return fwd?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

function checkRateLimit(ip: string, now: number): boolean {
  const entry = contactRateStore.get(ip);
  if (!entry || entry.resetAt <= now) {
    contactRateStore.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (entry.count >= RATE_MAX) return false;
  entry.count += 1;
  return true;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildMailto(to: string, name: string, email: string, subject: string, message: string) {
  return `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
}

export async function POST(req: NextRequest) {
  const now = Date.now();
  const ip = getClientIp(req);

  if (!checkRateLimit(ip, now)) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  let body: {
    name?: unknown;
    email?: unknown;
    subject?: unknown;
    message?: unknown;
    company?: unknown; // honeypot
  };

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Bots filling the hidden honeypot field get a silent 200
  if (typeof body.company === "string" && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true, id: crypto.randomUUID() }, { status: 200 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject =
    typeof body.subject === "string" && body.subject.trim()
      ? body.subject.trim()
      : "Portfolio Inquiry — Charitha";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter a valid name." }, { status: 400 });
  }
  if (!emailValid || email.length > 160) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }
  if (!message || message.length < 10 || message.length > 3000) {
    return NextResponse.json(
      { error: "Message must be between 10 and 3000 characters." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      {
        error: "Email API is not configured yet.",
        fallbackMailto: buildMailto(
          toEmail || "charitha@example.com",
          name,
          email,
          subject,
          message
        ),
      },
      { status: 503 }
    );
  }

  try {
    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: `Charitha Portfolio <${fromEmail}>`,
        to: [toEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        html: `
          <div style="font-family:sans-serif;line-height:1.6">
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(subject)}</p>
            <hr />
            <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
          </div>
        `,
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        {
          error: "Could not deliver email right now.",
          fallbackMailto: buildMailto(toEmail, name, email, subject, message),
        },
        { status: 502 }
      );
    }

    const data = await resendRes.json().catch(() => ({}));
    return NextResponse.json(
      { ok: true, id: data?.id ?? crypto.randomUUID() },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error: "Network error while contacting mail provider.",
        fallbackMailto: buildMailto(toEmail, name, email, subject, message),
      },
      { status: 502 }
    );
  }
}
