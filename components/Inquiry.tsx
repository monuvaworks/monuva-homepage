"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, Mail, X } from "lucide-react";
import { contactEmail } from "@/lib/content";
import type { Dict } from "@/lib/i18n";

const field =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-[15px] text-fg placeholder:text-fg-3 outline-none transition focus:border-violet focus:bg-white/[0.05]";

export default function Inquiry({ t }: { t: Dict["inquiry"] }) {
  const inquiryTypes = t.types;
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);
  const [type, setType] = useState(inquiryTypes[0]);
  const wrap = useRef<HTMLDivElement>(null);
  const [fallbackBefore, fallbackAfter] = t.fallback.split("{email}");

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#inquiry") {
        setOpen(true);
        requestAnimationFrame(() => wrap.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href="#inquiry"]')) setOpen(true);
    };
    sync();
    window.addEventListener("hashchange", sync);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const subject = `${t.mail.subject} ${type} — ${name}`;
    const body = [
      `${t.name}: ${name}`,
      `${t.email}: ${String(f.get("email") ?? "").trim()}`,
      `${t.typeLabel}: ${type}`,
      `${t.scope}: ${String(f.get("scope") ?? "").trim() || t.mail.tbd}`,
      "",
      String(f.get("message") ?? "").trim(),
    ].join("\n");
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <div ref={wrap} id="inquiry" className="mx-auto mt-14 max-w-3xl scroll-mt-28">
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="inquiry-form"
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-fg px-8 py-4 text-base font-semibold text-ink shadow-[0_0_60px_-10px_rgba(122,92,255,0.8)] transition-transform hover:scale-[1.03]"
        >
          <Mail size={18} />
          {t.button}
          <ArrowRight size={18} className={`transition-transform ${open ? "rotate-90" : "group-hover:translate-x-1"}`} />
        </button>
        <div className="flex items-center gap-2 text-sm text-fg-2">
          <span className="select-all font-mono">{contactEmail}</span>
          <button
            type="button"
            onClick={copy}
            aria-label={t.copy}
            className="grid size-8 place-items-center rounded-full text-fg-3 transition-colors hover:bg-white/10 hover:text-fg"
          >
            {copied ? <Check size={15} className="text-cyan" /> : <Copy size={15} />}
          </button>
          <span className="sr-only" aria-live="polite">{copied ? t.copied : ""}</span>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="inquiry-form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <form
              onSubmit={submit}
              className="relative mt-8 rounded-[28px] border border-line bg-ink-2/80 p-6 text-left backdrop-blur-xl md:p-10"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t.close}
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-fg-3 hover:bg-white/10 hover:text-fg"
              >
                <X size={18} />
              </button>
              <p className="font-display text-2xl font-bold">{t.heading}</p>
              <p className="mt-2 text-sm leading-[1.7] text-fg-2">{t.sub.replace("{email}", contactEmail)}</p>

              <fieldset className="mt-8">
                <legend className="mb-3 text-sm font-medium text-fg-2">{t.typeLabel}</legend>
                <div className="flex flex-wrap gap-2">
                  {inquiryTypes.map((it) => (
                    <label
                      key={it}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cyan ${
                        type === it ? "border-fg bg-fg text-ink" : "border-line text-fg-2 hover:border-line-strong hover:text-fg"
                      }`}
                    >
                      <input type="radio" name="type" value={it} checked={type === it} onChange={() => setType(it)} className="sr-only" />
                      {it}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-fg-2">
                  {t.name}
                  <input name="name" required autoComplete="name" placeholder={t.namePlaceholder} className={field} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-fg-2">
                  {t.email}
                  <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
                </label>
              </div>
              <label className="mt-4 grid gap-2 text-sm font-medium text-fg-2">
                <span>
                  {t.scope} <span className="font-normal text-fg-3">{t.optional}</span>
                </span>
                <input name="scope" placeholder={t.scopePlaceholder} className={field} />
              </label>
              <label className="mt-4 grid gap-2 text-sm font-medium text-fg-2">
                {t.message}
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder={t.messagePlaceholder}
                  className={`${field} resize-y`}
                />
              </label>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-[1.7] text-fg-3">
                  {t.note[0]}
                  <br className="hidden sm:block" /> {t.note[1]}
                </p>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-blue px-7 py-3.5 font-semibold text-white transition-transform hover:scale-[1.03]"
                >
                  {t.send} <ArrowRight size={16} />
                </button>
              </div>

              {opened && (
                <p role="status" className="mt-6 rounded-xl border border-line bg-white/[0.03] p-4 text-sm leading-[1.7] text-fg-2">
                  {fallbackBefore}<span className="text-fg">{contactEmail}</span>{fallbackAfter}
                </p>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
