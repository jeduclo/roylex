"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import type { Dictionary } from "@/content/en";
import type { Locale } from "@/lib/i18n";

type Status = "idle" | "sending" | "sent" | "invalid" | "failed";

export function ContactForm({
  lang,
  t,
  services,
  privacyHref,
}: {
  lang: Locale;
  t: Dictionary["contact"]["form"];
  services: string[];
  privacyHref: string;
}) {
  const [status, setStatus] = useState<Status>("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });
      setStatus(res.ok ? "sent" : res.status === 400 ? "invalid" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent")
    return (
      <div className="sent" role="status">
        <h2>{t.sent}</h2>
        <p>{t.sentText}</p>
      </div>
    );

  return (
    <form className="form" onSubmit={submit}>
      <label>
        {t.name}
        <input name="name" autoComplete="name" required maxLength={120} />
      </label>
      <div className="pair">
        <label>
          {t.email}
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label>
          {t.phone}
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </label>
      </div>
      <label>
        {t.service}
        <select name="service" defaultValue="">
          <option value="">{t.serviceDefault}</option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
          <option>{t.serviceOther}</option>
        </select>
      </label>
      <label>
        {t.message}
        <textarea name="message" rows={6} required maxLength={5000} aria-describedby="form-warning" />
      </label>
      <p id="form-warning" className="fine">{t.warning}</p>
      {/* Hidden from people. Automated spam tends to fill it in. */}
      <div className="trap" aria-hidden="true">
        <input name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="check">
        <input name="consent" type="checkbox" required />
        <span>{t.consent}</span>
      </label>
      <p className="fine">
        <Link href={privacyHref}>{t.privacy}</Link>
      </p>
      {(status === "invalid" || status === "failed") && (
        <p role="alert" className="error">{t[status]}</p>
      )}
      <button className="btn" disabled={status === "sending"}>
        {status === "sending" ? t.sending : t.send}
      </button>
    </form>
  );
}
