"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { links, nav } from "@/lib/content";
import type { Dict } from "@/lib/i18n";
import { htmlLang, localeCodes, localeCookie, localeNames, locales, type Locale } from "@/lib/i18n/config";

/** Remember the choice so "/" reopens in this language (read by proxy.ts). */
function rememberLocale(locale: Locale) {
  document.cookie = `${localeCookie}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

export default function Nav({ t, locale }: { t: Dict["nav"]; locale: Locale }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (!langRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setLangOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-500 ${
        scrolled || open
          ? "border-b border-line bg-ink/70 backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent"
      }`}
      style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}
    >
      <nav className="gutter mx-auto flex h-16 max-w-[1400px] items-center justify-between">
        <a href="#top" aria-label={t.home} onClick={() => setOpen(false)}>
          <Logo height={38} priority />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className="rounded-full px-4 py-2 text-[13.5px] font-medium text-fg-2 transition-colors hover:bg-white/5 hover:text-fg"
              >
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <div ref={langRef} className="relative hidden sm:block">
            <button
              type="button"
              aria-label={`${t.language}: ${localeNames[locale]}`}
              aria-haspopup="true"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((v) => !v)}
              className="flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-fg-2 transition-colors hover:bg-white/5 hover:text-fg"
            >
              <Globe size={15} />
              {localeCodes[locale]}
            </button>
            <AnimatePresence>
              {langOpen && (
                <motion.ul
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute right-0 top-11 w-44 overflow-hidden rounded-2xl border border-line-strong bg-ink-2/95 p-1.5 shadow-2xl backdrop-blur-xl"
                >
                  {locales.map((l) => (
                    <li key={l}>
                      <a
                        href={`/${l}`}
                        lang={htmlLang[l]}
                        hrefLang={htmlLang[l]}
                        aria-current={l === locale ? "page" : undefined}
                        onClick={() => rememberLocale(l)}
                        className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors hover:bg-white/10 ${
                          l === locale ? "text-fg" : "text-fg-2"
                        }`}
                      >
                        {localeNames[l]}
                        {l === locale && <Check size={15} className="text-cyan" />}
                      </a>
                    </li>
                  ))}
                </motion.ul>
              )}
            </AnimatePresence>
          </div>
          <a
            href="#inquiry"
            className="hidden rounded-full bg-fg px-4 py-2 text-[13px] font-semibold text-ink transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            {t.cta}
          </a>
          <button
            type="button"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full text-fg md:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "100dvh" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="gutter overflow-hidden md:hidden"
          >
            <ul className="flex flex-col pt-6">
              {nav.map((n, i) => (
                <motion.li
                  key={n.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.06 * i + 0.1 }}
                >
                  <a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className="font-display block border-b border-line py-5 text-3xl font-bold tracking-tight"
                  >
                    {n.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a
              href="#inquiry"
              onClick={() => setOpen(false)}
              className="mt-8 flex w-full items-center justify-center rounded-full bg-fg py-4 font-semibold text-ink"
            >
              {t.inquiry}
            </a>
            <ul aria-label={t.language} className="mt-6 grid grid-cols-4 gap-1.5">
              {locales.map((l) => (
                <li key={l}>
                  <a
                    href={`/${l}`}
                    lang={htmlLang[l]}
                    hrefLang={htmlLang[l]}
                    aria-current={l === locale ? "page" : undefined}
                    onClick={() => rememberLocale(l)}
                    className={`flex h-11 items-center justify-center rounded-full border text-[13px] font-medium ${
                      l === locale ? "border-fg bg-fg text-ink" : "border-line text-fg-2"
                    }`}
                  >
                    {localeNames[l]}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3 text-sm text-fg-2">
              <a href={links.youtube} target="_blank" rel="noreferrer">YouTube</a>
              <a href={links.radio} target="_blank" rel="noreferrer">Radio</a>
              <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={links.roblox} target="_blank" rel="noreferrer">Roblox</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
