"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Play, Users, Timer, Moon, Smile } from "lucide-react";
import Reveal from "./Reveal";
import { game, links } from "@/lib/content";

const factIcons = [Users, Timer, Moon, Smile];

export default function Game() {
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [reduce ? 1 : 1.18, 1]);
  const clip = useTransform(scrollYProgress, [0, 0.45], reduce ? ["inset(0% 0% 0% 0% round 28px)", "inset(0% 0% 0% 0% round 28px)"] : ["inset(8% 6% 8% 6% round 40px)", "inset(0% 0% 0% 0% round 28px)"]);

  return (
    <section id="game" className="relative overflow-hidden bg-[radial-gradient(90%_60%_at_50%_0%,rgba(255,179,71,0.10),transparent_70%)] py-28 md:py-40">
      <div className="gutter mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal><p className="eyebrow mb-6">02 — Game · Roblox</p></Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-[clamp(3rem,9vw,8rem)] font-extrabold leading-[0.9] tracking-[-0.05em]">
                {game.title}
                <span className="mt-3 block text-[0.32em] font-semibold tracking-[-0.01em] text-amber">{game.titleEn}</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="md:max-w-[26rem]">
            <p className="leading-[1.8] text-fg-2">{game.logline}</p>
            <a
              href={links.roblox}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-amber px-6 py-3.5 font-semibold text-ink shadow-[0_0_40px_-6px_rgba(255,179,71,0.7)] transition-transform hover:scale-[1.04]"
            >
              <Play size={16} fill="currentColor" /> Roblox에서 플레이
            </a>
          </Reveal>
        </div>

        <div ref={frame} className="relative mt-14 md:mt-20">
          <motion.div style={{ clipPath: clip }} className="relative aspect-[4/3] overflow-hidden bg-ink-3 sm:aspect-[16/9]">
            <motion.div style={{ scale }} className="absolute inset-0">
              <Image src="/works/game/01_night_camp.jpg" alt="등불 주위에 모인 플레이어들과 빛 정령, 바깥의 어둠 생물" fill sizes="(min-width: 1400px) 1320px, 100vw" className="object-cover" />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
              <p className="eyebrow text-amber/80">The one rule</p>
              <p className="font-display mt-3 max-w-[16ch] text-[clamp(1.5rem,4vw,3.4rem)] font-bold leading-[1.1] tracking-tight">
                “{game.rule}”
              </p>
            </div>
          </motion.div>
        </div>

        <ul className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4">
          {game.facts.map((f, i) => {
            const Icon = factIcons[i];
            return (
              <li key={f.k} className="bg-ink-2 p-6 md:p-8">
                <Icon size={18} className="text-amber" />
                <p className="eyebrow mt-5">{f.k}</p>
                <p className="font-display mt-1.5 text-lg font-semibold md:text-xl">{f.v}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-24 grid gap-14 md:mt-32 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div>
            <Reveal><h3 className="font-display text-3xl font-bold tracking-tight md:text-4xl">한 판의 리듬</h3></Reveal>
            <Reveal delay={0.05}>
              <p className="mt-4 leading-[1.8] text-fg-2">
                낮에 모은 빛을 어디에 쓸지가 그 판의 전략입니다. 밤이 끝날 때 남은 연료 비율 하나로 난이도를 맞췄습니다.
              </p>
            </Reveal>
            <ol className="relative mt-10 border-l border-line">
              {game.loop.map((s, i) => (
                <li key={s.phase} className="pb-9 last:pb-0">
                  <Reveal delay={0.06 * i} className="relative pl-8">
                    <span className={`absolute -left-[5px] top-1.5 size-[9px] rounded-full ${s.phase === "밤" ? "bg-violet shadow-[0_0_14px_3px_rgba(122,92,255,0.7)]" : "bg-amber shadow-[0_0_14px_3px_rgba(255,179,71,0.6)]"}`} />
                    <div className="flex items-baseline gap-3">
                      <span className="font-display text-xl font-bold">{s.phase}</span>
                      {s.time !== "—" && <span className="font-mono text-xs text-fg-3">{s.time}</span>}
                    </div>
                    <p className="mt-1.5 text-[15px] leading-[1.75] text-fg-2">{s.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid gap-4">
            <Reveal>
              <figure className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
                <Image src="/works/game/02_spirits_lineup.jpg" alt="수집할 수 있는 빛 정령들" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-1000 hover:scale-105" />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1.5 text-xs backdrop-blur">빛 정령 · 수집과 합성</figcaption>
              </figure>
            </Reveal>
            <Reveal delay={0.06}>
              <figure className="relative aspect-[16/9] overflow-hidden rounded-3xl border border-line">
                <Image src="/works/game/03_lantern_stages.jpg" alt="등불 강화 5단계" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover transition duration-1000 hover:scale-105" />
                <figcaption className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1.5 text-xs backdrop-blur">등불 강화 · 5단계</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <div className="mt-24 md:mt-32">
          <Reveal>
            <p className="eyebrow text-center">빛 바깥에서 기다리는 것들</p>
          </Reveal>
          <ul className="mt-8 flex flex-wrap items-end justify-center gap-x-2 gap-y-6 md:gap-x-8">
            {game.creatures.map((c, i) => (
              <motion.li
                key={c}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="w-[28%] sm:w-[17%] md:w-[15%]"
              >
                <motion.div
                  animate={reduce ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 4 + i * 0.6, repeat: Infinity, ease: "easeInOut" }}
                  className="relative aspect-square"
                >
                  <Image src={`/works/game/${c}.png`} alt="" fill sizes="200px" className="object-contain drop-shadow-[0_20px_30px_rgba(122,92,255,0.35)]" />
                </motion.div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
