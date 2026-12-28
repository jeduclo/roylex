import { NextResponse } from "next/server";

/**
 * Sends contact form messages by email through Resend (https://resend.com).
 * Needs three environment variables, described in .env.example.
 * Messages are not stored anywhere by this site.
 */
const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "invalid" }, { status: 400 });
  }
  if (!body || typeof body !== "object") return NextResponse.json({ error: "invalid" }, { status: 400 });

  // Spam trap filled in: answer as if it worked, send nothing.
  if (text(body.website, 10)) return NextResponse.json({ ok: true });

  const name = oneLine(text(body.name, 120));
  const email = text(body.email, 200);
  const phone = oneLine(text(body.phone, 40));
  const service = oneLine(text(body.service, 120));
  const message = text(body.message, 5000);
  if (!name || !message || body.consent !== "on" || !/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(email))
    return NextResponse.json({ error: "invalid" }, { status: 400 });

  const { RESEND_API_KEY, CONTACT_TO, CONTACT_FROM } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO || !CONTACT_FROM) {
    console.error("Contact form: RESEND_API_KEY, CONTACT_TO or CONTACT_FROM is not set.");
    return NextResponse.json({ error: "not configured" }, { status: 503 });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM,
        to: [CONTACT_TO],
        reply_to: email,
        subject: `ROYLEX website: ${name}${service ? ` (${service})` : ""}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone || "not given"}`,
          `Service: ${service || "not given"}`,
          `Language: ${body.lang === "fr" ? "French" : "English"}`,
          "",
          message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (res.ok) return NextResponse.json({ ok: true });
    console.error("Contact form: Resend answered", res.status, await res.text());
  } catch (error) {
    console.error("Contact form: could not reach Resend", error);
  }
  return NextResponse.json({ error: "send failed" }, { status: 502 });
}
