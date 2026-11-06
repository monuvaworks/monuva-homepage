import { Wordmark } from "./Logo";
import { links, nav } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="border-t border-line" style={{ paddingBottom: "env(safe-area-inset-bottom, 0px)" }}>
      <div className="gutter mx-auto grid max-w-[1400px] gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Wordmark />
          <p className="mt-5 max-w-xs text-sm leading-[1.8] text-fg-3">
            상상력과 기술로 더 나은 세상을.
            <br />
            Imagination, engineered.
          </p>
        </div>
        <div>
          <p className="eyebrow mb-4">Explore</p>
          <ul className="grid gap-2.5 text-sm text-fg-2">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-fg">{n.label}</a></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-4">Elsewhere</p>
          <ul className="grid gap-2.5 text-sm text-fg-2">
            <li><a href={links.youtube} target="_blank" rel="noreferrer" className="hover:text-fg">YouTube — J Note</a></li>
            <li><a href={links.radio} target="_blank" rel="noreferrer" className="hover:text-fg">YouTube — JNote Radio</a></li>
            <li><a href={links.roblox} target="_blank" rel="noreferrer" className="hover:text-fg">Roblox — 등불지기</a></li>
            <li><a href={links.github} target="_blank" rel="noreferrer" className="hover:text-fg">GitHub — monuvaworks</a></li>
          </ul>
        </div>
      </div>
      <div className="gutter mx-auto flex max-w-[1400px] flex-col justify-between gap-3 border-t border-line py-6 text-xs text-fg-3 sm:flex-row">
        <p>© 2026 MONUVA. All rights reserved.</p>
        <p className="font-mono">Made with imagination × technology</p>
      </div>
      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="font-display translate-y-[18%] text-center text-[22vw] font-extrabold leading-none tracking-[-0.06em] text-white/[0.035]">MONUVA</p>
      </div>
    </footer>
  );
}
