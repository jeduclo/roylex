import { NextResponse, type NextRequest } from "next/server";

/** Sends visitors who open "/" to French or English, based on their browser. French is the default. */
export function proxy(request: NextRequest) {
  const preferred = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.slice(0, 2).toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((x) => x.lang === "fr" || x.lang === "en")
    .sort((a, b) => b.q - a.q)[0];
  const response = NextResponse.redirect(new URL(`/${preferred?.lang ?? "fr"}`, request.url));
  response.headers.set("Vary", "Accept-Language");
  return response;
}

export const config = { matcher: "/" };
