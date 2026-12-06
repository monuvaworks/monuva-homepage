import { Clapperboard, Gamepad2, Music2, Boxes, Terminal, Cpu } from "lucide-react";
import Reveal from "./Reveal";
import { Wordmark } from "./Logo";
import type { Dict } from "@/lib/i18n";

const houses = [
  { division: "Studio" as const, accent: "from-violet to-pink", glow: "bg-pink/20", icons: [Clapperboard, Music2, Gamepad2] },
  { division: "Labs" as const, accent: "from-blue to-cyan", glow: "bg-cyan/20", icons: [Boxes, Terminal, Cpu] },
];

export default function Studio({ t }: { t: Dict["studio"] }) {
  return (
    <section id="studio" className="gutter relative mx-auto max-w-[1400px] py-28 md:py-40">
      <Reveal>
        <p className="eyebrow mb-6">01 — About</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-display max-w-[18ch] text-[clamp(2.2rem,5.6vw,5rem)] font-bold leading-[1.08] tracking-[-0.035em]">
          {t.title.a}<span className="text-fg-3">{t.title.hi}</span>{t.title.b}
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-8 max-w-[44rem] text-lg leading-[1.8] text-fg-2">
          {t.body}
        </p>
      </Reveal>

      <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2 md:gap-5">
        {houses.map((h, i) => (
          <Reveal key={h.division} delay={0.08 * i}>
            <article className="group relative h-full overflow-hidden rounded-[28px] border border-line bg-ink-2 p-8 md:p-12">
              <div className={`absolute -right-24 -top-24 size-72 rounded-full ${h.glow} blur-3xl transition-transform duration-1000 group-hover:scale-125`} />
              <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${h.accent}`} />
              <h3 className="relative">
                <Wordmark height={22} division={h.division} />
              </h3>
              <p className="relative mt-6 text-[15px] font-medium text-fg">{t.houses[i].tag}</p>
              <p className="relative mt-4 max-w-[30rem] leading-[1.8] text-fg-2">{t.houses[i].text}</p>
              <ul className="relative mt-10 flex flex-wrap gap-2">
                {h.icons.map((Icon, j) => (
                  <li key={j} className="flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-fg">
                    <Icon size={15} className="text-fg-2" />
                    {t.houses[i].items[j]}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
