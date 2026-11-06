"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import StarField from "./StarField";

const portals = [
  { verb: "게임 소개", label: "등불지기 · Roblox", href: "#game", img: "/works/game/01_night_camp.jpg", tint: "#FFB347" },
  { verb: "영상 둘러보기", label: "J Note · YouTube", href: "#channel", img: "/works/yt/VmJznmt0YVQ.jpg", tint: "#FF5CA8" },
  { verb: "도구 살펴보기", label: "Blockshot · GitHub", href: "#labs", img: "/works/apps/blockshot.jpg", tint: "#00D4FF" },
];

const ease = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 160]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const planetY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);

  return (
    <section ref={ref} id="top" className="grain relative isolate flex min-h-[100svh] flex-col overflow-clip">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_50%_0%,#151033_0%,#07090F_55%)]" />
      <StarField />

      <motion.div style={{ y: planetY }} aria-hidden="true" className="absolute inset-x-0 -bottom-[62vw] -z-10 mx-auto aspect-square w-[150vw] max-w-none md:-bottom-[78vw] md:w-[130vw]">
        <div className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,#0B0F1A_92%,transparent)]" />
        <div className="absolute inset-0 rounded-full shadow-[0_-2px_0_0_rgba(255,255,255,0.35),0_-30px_120px_-10px_rgba(122,92,255,0.65),0_-80px_220px_0_rgba(0,212,255,0.25)]" />
        <div className="animate-drift absolute -top-24 left-1/2 h-48 w-[60%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,92,168,0.35),transparent)] blur-2xl" />
      </motion.div>

      <motion.div style={{ y, opacity: fade }} className="gutter relative mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-center pb-40 pt-32 md:pb-56">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease }}
          className="font-display mb-8 flex items-center gap-3 text-[15px] font-medium text-fg-2 md:text-base"
        >
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-cyan opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-cyan" />
          </span>
          Imagine Better. Create Better.
        </motion.p>

        <h1 className="font-display text-[clamp(3rem,10.5vw,10rem)] font-bold leading-[0.95] tracking-[-0.045em]">
          {["상상을", "작동하는 세계로."].map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.08em]">
              <motion.span
                className={`block ${i === 1 ? "text-spectrum" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: 0 }}
                transition={{ duration: 1.2, delay: 0.3 + i * 0.12, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 grid gap-10 md:mt-14 md:grid-cols-[1.1fr_1fr] md:items-end">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.75, ease }}
            className="max-w-[34rem] text-[17px] leading-[1.75] text-fg-2 md:text-lg"
          >
            MONUVA는 AI로 단편영화와 뮤직비디오를 만들고, Roblox에 게임 세계를 열고,
            그 과정에 필요한 도구를 직접 만들어 공개합니다.
            <span className="mt-3 block font-display font-semibold text-fg">
              We make things you can play, watch, and use.
            </span>
          </motion.p>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 0.9 } } }}
            className="grid grid-cols-3 gap-2.5 sm:gap-3"
          >
            {portals.map((p) => (
              <motion.li
                key={p.verb}
                variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0, transition: { duration: 0.9, ease } } }}
              >
                <a
                  href={p.href}
                  className="group relative block aspect-[3/4] overflow-hidden rounded-2xl border border-line bg-ink-3"
                >
                  <Image
                    src={p.img}
                    alt=""
                    fill
                    sizes="(min-width: 768px) 15vw, 30vw"
                    className="object-cover opacity-60 transition duration-700 group-hover:scale-110 group-hover:opacity-90"
                    priority
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <span
                    className="absolute inset-x-0 bottom-0 h-px opacity-0 transition group-hover:opacity-100"
                    style={{ background: p.tint, boxShadow: `0 0 24px 2px ${p.tint}` }}
                  />
                  <span className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
                    <span className="font-display flex items-end justify-between gap-1 text-[15px] font-bold leading-[1.25] tracking-tight [word-break:keep-all] sm:text-xl">
                      {p.verb}
                      <ArrowDownRight size={18} className="shrink-0 text-fg-2 transition group-hover:text-fg" />
                    </span>
                    <span className="mt-1 block truncate text-[11px] text-fg-2 sm:text-xs">{p.label}</span>
                  </span>
                </a>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </motion.div>
    </section>
  );
}
