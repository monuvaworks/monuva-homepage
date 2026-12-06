import { ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import StarField from "./StarField";
import { BrandSymbol } from "./Logo";
import Inquiry from "./Inquiry";
import { links } from "@/lib/content";
import type { Dict } from "@/lib/i18n";

export default function Contact({ t, inquiry }: { t: Dict["contact"]; inquiry: Dict["inquiry"] }) {
  const doors = [
    { name: "YouTube", handle: "@JNote", text: t.doors.youtube, href: links.youtube, color: "#FF5CA8" },
    { name: "Radio", handle: "@JNoteRadio", text: t.doors.radio, href: links.radio, color: "#E9C98B" },
    { name: "Roblox", handle: t.robloxHandle, text: t.doors.roblox, href: links.roblox, color: "#FFB347" },
    { name: "GitHub", handle: "monuvaworks", text: t.doors.github, href: links.github, color: "#00D4FF" },
  ];

  return (
    <section id="contact" className="grain relative isolate overflow-clip py-32 md:py-48">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_100%,#1B1440_0%,#07090F_70%)]" />
      <StarField density={0.00012} />
      <div className="animate-orbit pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05] motion-reduce:animate-none">
        <span className="absolute -top-1 left-1/2 size-2 rounded-full bg-amber shadow-[0_0_20px_4px_rgba(255,179,71,0.8)]" />
      </div>
      <div className="animate-orbit pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.05] [animation-direction:reverse] [animation-duration:28s] motion-reduce:animate-none">
        <span className="absolute -bottom-1 left-1/2 size-1.5 rounded-full bg-cyan shadow-[0_0_16px_4px_rgba(0,212,255,0.8)]" />
      </div>

      <div className="gutter relative mx-auto max-w-[1400px] text-center">
        <Reveal>
          <div className="relative mx-auto mb-12 w-fit">
            <div className="absolute inset-0 -z-10 scale-150 rounded-full bg-[radial-gradient(closest-side,rgba(122,92,255,0.35),transparent)] blur-2xl" />
            <BrandSymbol height={96} className="drop-shadow-[0_10px_40px_rgba(255,92,168,0.35)] md:hidden" />
            <BrandSymbol height={132} className="hidden drop-shadow-[0_10px_40px_rgba(255,92,168,0.35)] md:block" />
          </div>
        </Reveal>
        <Reveal><p className="eyebrow mb-8">06 — Let’s build</p></Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display mx-auto max-w-[14ch] text-[clamp(2.8rem,8.4vw,8rem)] font-bold leading-[0.95] tracking-[-0.05em]">
            {t.title.a}<span className="whitespace-nowrap text-spectrum">{t.title.hi}</span>{t.title.b}
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-[34rem] text-lg leading-[1.8] text-fg-2">
            {t.body}
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <Inquiry t={inquiry} />
        </Reveal>

        <Reveal>
          <p className="eyebrow mb-6 mt-24">{t.or}</p>
        </Reveal>
        <div className="mx-auto grid max-w-6xl gap-3 text-left sm:grid-cols-2 lg:grid-cols-4">
          {doors.map((d, i) => (
            <Reveal key={d.name} delay={0.08 * i}>
              <a
                href={d.href}
                target="_blank"
                rel="noreferrer"
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white/[0.03] p-7 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-line-strong hover:bg-white/[0.06]"
              >
                <span className="absolute -right-10 -top-10 size-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-60" style={{ background: d.color }} />
                <span className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold">{d.name}</span>
                  <ArrowUpRight size={20} className="text-fg-3 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" />
                </span>
                <span className="mt-1 font-mono text-xs" style={{ color: d.color }}>{d.handle}</span>
                <span className="mt-6 text-[15px] leading-[1.7] text-fg-2">{d.text}</span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
