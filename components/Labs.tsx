import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import Reveal from "./Reveal";
import { links, productData } from "@/lib/content";
import type { Dict } from "@/lib/i18n";

function GitHubMark({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export default function Labs({ t }: { t: Dict["labs"] }) {
  const [blockshot, consolent, ...building] = productData.map((p) => ({ ...p, ...t.products[p.name] }));
  const status = (live: boolean) => ({ live, label: live ? t.live : t.building });

  return (
    <section id="labs" className="relative overflow-clip py-28 md:py-40">
      <div className="pointer-events-none absolute -left-40 top-40 size-[520px] rounded-full bg-cyan/10 blur-[120px]" />
      <div className="gutter relative mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow mb-6">04 — Labs · GitHub</p></Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display max-w-[14ch] text-[clamp(2.4rem,6vw,5.4rem)] font-bold leading-[1.02] tracking-[-0.04em]">
                {t.title.a}<span className="text-fg-3">{t.title.b}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <a href={links.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong px-5 py-3 text-sm font-medium transition-colors hover:bg-white/5">
              <GitHubMark /> github.com/monuvaworks
              <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 md:mt-20 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <article className="group flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-ink-2">
              <div className="relative aspect-[1600/1217] overflow-hidden border-b border-line bg-[#0B0C10]">
                <Image src={blockshot.image!} alt={t.blockshotAlt} fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover object-top transition duration-1000 group-hover:scale-[1.03]" />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <Meta {...status(blockshot.live)} stack={blockshot.stack} />
                <h3 className="font-display mt-4 text-3xl font-bold tracking-tight md:text-4xl">{blockshot.name}</h3>
                <p className="mt-3 text-lg text-fg">{blockshot.summary}</p>
                <p className="mt-3 leading-[1.8] text-fg-2">{blockshot.detail}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-8">
                  <a href={blockshot.demo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyan px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.04]">
                    {t.demo} <ArrowUpRight size={15} />
                  </a>
                  <a href={blockshot.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium hover:bg-white/5">
                    <GitHubMark size={14} /> {t.source}
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08} className="min-w-0 lg:col-span-5">
            <article className="flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-ink-2">
              <div className="overflow-x-auto whitespace-nowrap border-b border-line bg-[#05070C] p-5 font-mono text-[12.5px] leading-[1.9] md:p-7">
                <div className="mb-4 flex gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#FF5F57]" />
                  <span className="size-2.5 rounded-full bg-[#FEBC2E]" />
                  <span className="size-2.5 rounded-full bg-[#28C840]" />
                </div>
                <p className="text-fg-3">$ curl localhost:9999/v1/chat/completions \</p>
                <p className="pl-4 text-fg-3">-d <span className="text-amber">{`'{"model":"claude-code",`}</span></p>
                <p className="pl-8 text-amber">{`"messages":[{"role":"user",`}</p>
                <p className="pl-8 text-amber">{`"content":"${t.terminal}"}]}'`}</p>
                <p className="mt-3 text-cyan">● session s_a54b · Claude Code</p>
                <p className="text-fg-2">  ✓ 42 passed in 3.1s<span className="animate-blink ml-1 inline-block h-3.5 w-2 translate-y-0.5 bg-fg-2" /></p>
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <div className="flex items-center justify-between">
                  <Meta {...status(consolent.live)} stack={consolent.stack} />
                  <span className="flex items-center gap-1 text-xs text-fg-3"><Star size={13} /> {consolent.stars}</span>
                </div>
                <h3 className="font-display mt-4 text-3xl font-bold tracking-tight">{consolent.name}</h3>
                <p className="mt-3 text-lg text-fg">{consolent.summary}</p>
                <p className="mt-3 leading-[1.8] text-fg-2">{consolent.detail}</p>
                <a href={consolent.href} target="_blank" rel="noreferrer" className="mt-auto inline-flex w-fit items-center gap-2 pt-8 text-sm font-medium text-fg hover:text-cyan">
                  <GitHubMark size={14} /> monuvaworks/consolent-swift <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          </Reveal>
        </div>

        <Reveal>
          <p className="eyebrow mb-5 mt-16 md:mt-20">In the workshop</p>
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3">
          {building.map((p, i) => (
            <Reveal key={p.name} delay={0.06 * i}>
              <article className="group relative h-full overflow-hidden rounded-3xl border border-dashed border-line-strong p-7 transition-colors hover:border-solid hover:bg-ink-2">
                <Meta {...status(p.live)} stack={p.stack} />
                <h3 className="font-display mt-4 text-2xl font-bold tracking-tight">{p.name}</h3>
                <p className="mt-2.5 leading-[1.7] text-fg-2">{p.summary}</p>
                {p.detail && <p className="mt-2 text-sm leading-[1.7] text-fg-3">{p.detail}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Meta({ live, label, stack }: { live: boolean; label: string; stack: string }) {
  return (
    <p className="flex flex-wrap items-center gap-2.5 text-xs">
      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-medium ${live ? "bg-cyan/10 text-cyan" : "bg-amber/10 text-amber"}`}>
        <span className={`size-1.5 rounded-full ${live ? "bg-cyan" : "bg-amber"}`} />
        {label}
      </span>
      <span className="font-mono text-fg-3">{stack}</span>
    </p>
  );
}
