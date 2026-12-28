"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { en } from "@/content/en";
import { fr } from "@/content/fr";

export default function NotFound() {
  const lang = useParams<{ lang?: string }>()?.lang === "en" ? "en" : "fr";
  const t = (lang === "en" ? en : fr).notFound;
  return (
    <div className="page-head"><div className="wrap">
      <h1>{t.title}</h1>
      <p className="lead">{t.text}</p>
      <p className="actions"><Link href={`/${lang}`} className="btn btn-accent">{t.home}</Link></p>
    </div></div>
  );
}
