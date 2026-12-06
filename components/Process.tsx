import Reveal from "./Reveal";
import { processData } from "@/lib/content";
import type { Dict } from "@/lib/i18n";

export default function Process({ t }: { t: Dict["process"] }) {
  return (
    <section id="process" className="relative border-t border-line bg-ink-2 py-28 md:py-40">
      <div className="gutter mx-auto max-w-[1400px]">
        <Reveal><p className="eyebrow mb-6">05 — Process</p></Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display max-w-[20ch] text-[clamp(2.2rem,5.2vw,4.6rem)] font-bold leading-[1.06] tracking-[-0.035em]">
            {t.title.a}<span className="whitespace-nowrap text-spectrum">{t.title.hi}</span>{t.title.b}
          </h2>
        </Reveal>

        <ol className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-line bg-line md:mt-24 md:grid-cols-2 lg:grid-cols-4">
          {processData.map((s, i) => (
            <li key={s.no} className="bg-ink-2">
              <Reveal delay={0.07 * i} className="group relative flex h-full min-h-[300px] flex-col p-8 transition-colors duration-500 hover:bg-ink-3 md:p-10">
                <span className="font-display text-[5.5rem] font-extrabold leading-none tracking-[-0.06em] text-white/[0.06] transition-colors duration-500 group-hover:text-white/[0.12]">
                  {s.no}
                </span>
                <p className="eyebrow mt-auto">{s.en}</p>
                <h3 className="font-display mt-2 text-2xl font-bold">{t.steps[i].title}</h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-fg-2">{t.steps[i].text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
