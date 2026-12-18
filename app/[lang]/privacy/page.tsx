import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Footer from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { contactEmail } from "@/lib/content";
import { getDictionary } from "@/lib/i18n";
import { hasLocale, htmlLang, localeNames, locales } from "@/lib/i18n/config";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).privacy;
  return {
    title: `${t.title} — MONUVA`,
    description: t.intro,
    alternates: {
      canonical: `/${lang}/privacy`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}/privacy`])),
        "x-default": "/en/privacy",
      },
    },
  };
}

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

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.privacy;

  return (
    <>
      <header className="border-b border-line" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        <div className="gutter mx-auto flex h-16 max-w-[1400px] items-center justify-between">
          <a href={`/${lang}`} aria-label={dict.nav.home}>
            <Logo height={38} priority />
          </a>
          <a href={`/${lang}`} className="inline-flex items-center gap-2 text-sm text-fg-2 hover:text-fg">
            <ArrowLeft size={16} aria-hidden="true" />
            {t.back}
          </a>
        </div>
      </header>

      <main className="gutter mx-auto max-w-[760px] py-20 md:py-28">
        <p className="eyebrow">{t.updated}</p>
        <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.15] tracking-[-0.02em] md:text-5xl">{t.title}</h1>
        <p className="mt-8 text-lg leading-[1.8] text-fg-2">{t.intro}</p>

        <div className="mt-16 grid gap-12">
          {t.sections.map((s, i) => (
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

        <nav aria-label={t.languages} className="mt-16 border-t border-line pt-8">
          <p className="eyebrow mb-4">{t.languages}</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {locales.map((l) => (
              <li key={l}>
                <a
                  href={`/${l}/privacy`}
                  lang={htmlLang[l]}
                  hrefLang={htmlLang[l]}
                  aria-current={l === lang ? "page" : undefined}
                  className={l === lang ? "text-fg" : "text-fg-3 hover:text-fg"}
                >
                  {localeNames[l]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <Footer t={dict.footer} locale={lang} />
    </>
  );
}
