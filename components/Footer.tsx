import Image from "next/image";
import { Logo } from "./Logo";
import { links, nav } from "@/lib/content";
import type { Dict } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";

// Links carry the language path, so they also work from pages other than the home page.
export default function Footer({ t, locale }: { t: Dict["footer"]; locale: Locale }) {
  return (
    <footer className="border-t border-line" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      <div className="gutter mx-auto grid max-w-[1400px] gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo height={48} />
          <p className="font-display mt-6 text-lg font-semibold leading-snug text-fg">
            Imagine Better.
            <br />
            Create Better.
          </p>
          <p className="mt-3 max-w-xs text-sm leading-[1.8] text-fg-3">{t.motto}</p>
        </div>
        <div>
          <p className="eyebrow mb-4">Explore</p>
          <ul className="grid gap-2.5 text-sm text-fg-2">
            {nav.map((n) => (
              <li key={n.href}><a href={`/${locale}${n.href}`} className="hover:text-fg">{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="grid gap-2.5 text-sm text-fg-2">
            <li><a href={links.youtube} target="_blank" rel="noreferrer" className="hover:text-fg">YouTube — J Note</a></li>
            <li><a href={links.radio} target="_blank" rel="noreferrer" className="hover:text-fg">YouTube — JNote Radio</a></li>
            <li><a href={links.roblox} target="_blank" rel="noreferrer" className="hover:text-fg">{t.roblox}</a></li>
            <li><a href={links.github} target="_blank" rel="noreferrer" className="hover:text-fg">GitHub — monuvaworks</a></li>
          </ul>
        </div>
      </div>
      <div className="gutter mx-auto flex max-w-[1400px] flex-col justify-between gap-3 border-t border-line py-6 text-xs text-fg-3 sm:flex-row">
        <p>© 2026 MONUVA. All rights reserved.</p>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a href={`/${locale}/privacy`} className="hover:text-fg">{t.privacy}</a>
          <span className="font-mono">monuvaworks.com</span>
        </p>
      </div>
      <div aria-hidden="true" className="gutter pointer-events-none mx-auto max-w-[1400px] select-none pb-10 pt-4 opacity-[0.06]">
        <Image src="/brand/wordmark-white.png" alt="" width={1800} height={204} sizes="100vw" className="block h-auto w-full" />
      </div>
    </footer>
  );
}
