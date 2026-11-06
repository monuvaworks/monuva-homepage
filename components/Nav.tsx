"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { links, nav } from "@/lib/content";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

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
        <a href="#top" aria-label="MONUVA 홈" onClick={() => setOpen(false)}>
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
          <a
            href="#inquiry"
            className="hidden rounded-full bg-fg px-4 py-2 text-[13px] font-semibold text-ink transition-transform hover:scale-[1.03] sm:inline-flex"
          >
            함께 만들기
          </a>
          <button
            type="button"
            aria-label={open ? "메뉴 닫기" : "메뉴 열기"}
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
              협업 문의하기
            </a>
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
