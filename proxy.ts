import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { fallbackLocale, hasLocale, localeCookie, type Locale } from "@/lib/i18n/config";

/** First language in Accept-Language that the site has, e.g. "ja-JP,ja;q=0.9,en;q=0.8" → "ja". */
function fromHeader(header: string | null): Locale | undefined {
  if (!header) return undefined;
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.toLowerCase().split("-")[0], q: q ? Number(q.split("=")[1]) : 1 };
    })
    .filter((e) => e.q > 0)
    .sort((a, b) => b.q - a.q);
  return ranked.map((e) => e.lang).find(hasLocale);
}

/** Pages that may be opened without a language, e.g. the privacy link given to app stores. */
const bare = new Set(["/", "/privacy", "/privacy/nova"]);

// Every page lives under /<lang>. An address without one is sent to the visitor's language:
// the one they picked in the switcher, else their browser's, else English.
export function proxy(request: NextRequest) {
  // Probes for files this site never serves (/sw.js from a stale service worker, /favicon.ico, /wp-login.php
  // from bots). Answer here so they don't reach app/[lang] as if "sw.js" were a language.
  const { pathname } = request.nextUrl;
  if (!bare.has(pathname)) return new NextResponse(null, { status: 404 });

  const saved = request.cookies.get(localeCookie)?.value;
  const locale =
    (saved && hasLocale(saved) ? saved : undefined) ??
    fromHeader(request.headers.get("accept-language")) ??
    fallbackLocale;
  const url = request.nextUrl.clone();
  url.pathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = { matcher: ["/", "/privacy", "/privacy/nova", "/:file([^/]+\\.(?:js|map|php|ico))"] };
