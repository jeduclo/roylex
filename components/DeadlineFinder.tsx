"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/content/en";
import type { Locale } from "@/lib/i18n";
import { nextDeadlines } from "@/lib/deadlines";

const place = (month: number, radius: number) => {
  const a = ((month * 30 - 90) * Math.PI) / 180;
  return { left: `${(50 + radius * Math.cos(a)).toFixed(3)}%`, top: `${(50 + radius * Math.sin(a)).toFixed(3)}%` };
};

export function DeadlineFinder({ lang, t }: { lang: Locale; t: Dictionary["deadlines"] }) {
  const [month, setMonth] = useState(11);
  const [turn, setTurn] = useState(-30); // degrees, so the dial always takes the short way round
  // The date is read in the visitor's browser, so a page built weeks ago stays correct.
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);

  function choose(m: number) {
    setMonth(m);
    setTurn((now) => now + ((((m * 30 - now) % 360) + 540) % 360) - 180);
  }

  const short = new Intl.DateTimeFormat(`${lang}-CA`, { month: "short" });
  const long = new Intl.DateTimeFormat(`${lang}-CA`, { month: "long" });
  const full = new Intl.DateTimeFormat(`${lang}-CA`, { day: "numeric", month: "long", year: "numeric" });

  const d = today && nextDeadlines(month, today);
  const next = d && (d.tax.passed ? d.returns : d.tax);
  const rows = [
    { label: t.yearEnd, value: d?.yearEnd, plain: true },
    { label: t.tax, note: t.taxNote, value: d?.tax },
    { label: t.t2, value: d?.returns },
    { label: t.co17, value: d?.returns },
  ];

  return (
    <section className="finder" aria-labelledby="finder-title">
      <div className="wrap section">
        <div className="dial" role="group" aria-labelledby="finder-title">
          <svg viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="200" r="126" className="dial-track" />
            <g className="dial-hand" style={{ transform: `rotate(${turn - 90}deg)` }}>
              <circle cx="200" cy="200" r="126" pathLength={12} strokeDasharray="6 6" className="dial-arc" />
              <circle cx="326" cy="200" r="12" className="dial-start" />
              <circle cx="263" cy="309.1" r="9" className="dial-stop" />
              <circle cx="74" cy="200" r="12" className="dial-stop" />
            </g>
          </svg>
          {Array.from({ length: 12 }, (_, m) => (
            <button
              key={m}
              type="button"
              style={place(m, 43)}
              aria-pressed={m === month}
              aria-label={long.format(new Date(2026, m, 1))}
              onClick={() => choose(m)}
            >
              {short.format(new Date(2026, m, 1)).replace(".", "")}
            </button>
          ))}
          <p className="dial-count" aria-live="polite">
            {next ? (
              <>
                <strong>{next.days}</strong>
                <span>{next.days === 1 ? t.day : t.days}</span>
                <span className="dial-what">{d.tax.passed ? t.untilReturns : t.untilTax}</span>
              </>
            ) : null}
          </p>
        </div>

        <div className="finder-text">
          <h2 id="finder-title">{t.title}</h2>
          <p className="lead">{t.help}</p>
          <dl>
            {rows.map((r) => (
              <div key={r.label} className="row">
                <dt>
                  {r.label}
                  {r.note && <small>{r.note}</small>}
                </dt>
                <dd className={!r.plain && !r.value?.passed ? "due" : undefined}>
                  {r.value ? full.format(r.value.date) : "…"}
                  {!r.plain && r.value?.passed && <small>{t.passed}</small>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="fine">{t.note}</p>
        </div>
      </div>
    </section>
  );
}
