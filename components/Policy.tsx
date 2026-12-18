import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Footer from "./Footer";
import { Logo } from "./Logo";
import { contactEmail } from "@/lib/content";
import type { Dict } from "@/lib/i18n";
import { htmlLang, localeNames, locales, type Locale } from "@/lib/i18n/config";

export type PolicyDoc = { title: string; updated: string; intro: string; sections: { h: string; p: string[] }[] };

/** Turns "{email}" inside a sentence into a link to the contact address. */
function Paragraph({ text }: { text: string }) {
  const [before, after] = text.split("{email}");
  if (after === undefined) return <p>{text}</p>;
  return (
    <p>
      {before}
      <a href={`mailto:${contactEmail}`} className="text-fg underline decoration-line-strong underline-offset-4 hover:decoration-fg">
        {contactEmail}
      </a>
      {after}
    </p>
  );
}

/**
 * A policy document page. `path` is its address after the language ("/privacy", "/privacy/nova"),
 * used for the language links. `related` points to the other policy on the site.
 */
export default function Policy({
  doc,
  dict,
  locale,
  path,
  related,
}: {
  doc: PolicyDoc;
  dict: Dict;
  locale: Locale;
  path: string;
  related: { label: string; path: string };
}) {
  const ui = dict.privacy;
  return (
    <>
      <header className="border-b border-line" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        <div className="gutter mx-auto flex h-16 max-w-[1400px] items-center justify-between">
          <a href={`/${locale}`} aria-label={dict.nav.home}>
            <Logo height={38} priority />
          </a>
          <a href={`/${locale}`} className="inline-flex items-center gap-2 text-sm text-fg-2 hover:text-fg">
            <ArrowLeft size={16} aria-hidden="true" />
            {ui.back}
          </a>
        </div>
      </header>

      <main className="gutter mx-auto max-w-[760px] py-20 md:py-28">
        <p className="eyebrow">{doc.updated}</p>
        <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.15] tracking-[-0.02em] md:text-5xl">{doc.title}</h1>
        <p className="mt-8 text-lg leading-[1.8] text-fg-2">{doc.intro}</p>

        <div className="mt-16 grid gap-12">
          {doc.sections.map((s, i) => (
            <section key={s.h} className="border-t border-line pt-8">
              <h2 className="font-display flex items-baseline gap-4 text-xl font-semibold">
                <span className="font-mono text-xs font-normal text-fg-3">{String(i + 1).padStart(2, "0")}</span>
                {s.h}
              </h2>
              <div className="mt-4 grid gap-4 leading-[1.85] text-fg-2">
                {s.p.map((text) => (
                  <Paragraph key={text} text={text} />
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 grid gap-10 border-t border-line pt-8 sm:grid-cols-2">
          <div>
            <p className="eyebrow mb-4">{ui.related}</p>
            <a href={`/${locale}${related.path}`} className="inline-flex items-center gap-1.5 text-sm text-fg-2 hover:text-fg">
              {related.label}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
          <nav aria-label={ui.languages}>
            <p className="eyebrow mb-4">{ui.languages}</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {locales.map((l) => (
                <li key={l}>
                  <a
                    href={`/${l}${path}`}
                    lang={htmlLang[l]}
                    hrefLang={htmlLang[l]}
                    aria-current={l === locale ? "page" : undefined}
                    className={l === locale ? "text-fg" : "text-fg-3 hover:text-fg"}
                  >
                    {localeNames[l]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>

      <Footer t={dict.footer} locale={locale} />
    </>
  );
}

/** Title, description and language alternates shared by the policy pages. */
export function policyMetadata(doc: PolicyDoc, locale: Locale, path: string) {
  return {
    title: doc.title.includes("MONUVA") ? doc.title : `${doc.title} — MONUVA`,
    description: doc.intro,
    alternates: {
      canonical: `/${locale}${path}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}${path}`])),
        "x-default": `/en${path}`,
      },
    },
  };
}
