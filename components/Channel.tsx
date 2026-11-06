"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Play, X, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { channelStats, links, videos, type Video } from "@/lib/content";

const kinds = ["전체", "단편영화", "트레일러·광고", "뮤직비디오", "모델 실험"] as const;

export default function Channel() {
  const [kind, setKind] = useState<(typeof kinds)[number]>("전체");
  const [playing, setPlaying] = useState<Video | null>(null);
  const list = useMemo(() => (kind === "전체" ? videos : videos.filter((v) => v.kind === kind)), [kind]);
  const [lead, ...rest] = list;

  useEffect(() => {
    if (!playing) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPlaying(null);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [playing]);

  return (
    <section id="channel" className="relative border-t border-line bg-ink-2 py-28 md:py-40">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-[radial-gradient(60%_100%_at_80%_0%,rgba(255,92,168,0.12),transparent)]" />
      <div className="gutter relative mx-auto max-w-[1400px]">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr] md:items-end">
          <div>
            <Reveal><p className="eyebrow mb-6">03 — Channel · YouTube</p></Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-[clamp(2.4rem,6vw,5.4rem)] font-bold leading-[1.02] tracking-[-0.04em]">
                프롬프트 세 줄 뒤에 <br className="hidden sm:block" />
                <span className="text-spectrum">한 편의 영화.</span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-4">
              <Image src="/works/yt/channel.jpg" alt="J Note 채널 아이콘" width={56} height={56} className="rounded-full border border-line-strong" />
              <div className="min-w-0">
                <p className="font-display text-xl font-bold">J Note</p>
                <p className="text-sm text-fg-3">@JNote · AI 영화와 실험 기록</p>
              </div>
              <a href={links.youtube} target="_blank" rel="noreferrer" className="ml-auto shrink-0 rounded-full bg-fg px-5 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.04]">
                구독하기
              </a>
            </div>
            <dl className="mt-8 grid grid-cols-3 border-t border-line pt-6">
              {channelStats.map((s) => (
                <div key={s.label}>
                  <dt className="eyebrow">{s.label}</dt>
                  <dd className="font-display mt-1 text-3xl font-bold tracking-tight">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <LayoutGroup>
          <div role="tablist" aria-label="영상 장르" className="-mx-1 mt-16 flex gap-1 overflow-x-auto px-1 pb-2 [scrollbar-width:none] md:mt-20 [&::-webkit-scrollbar]:hidden">
            {kinds.map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={kind === k}
                onClick={() => setKind(k)}
                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${kind === k ? "text-ink" : "text-fg-2 hover:text-fg"}`}
              >
                {kind === k && <motion.span layoutId="kind-pill" className="absolute inset-0 rounded-full bg-fg" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                <span className="relative">{k}</span>
              </button>
            ))}
          </div>

          <motion.div layout className="mt-6 grid gap-4 md:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {lead && (
                <motion.div
                  key={`lead-${lead.id}`}
                  layout
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="md:col-span-8 md:row-span-2"
                >
                  <VideoCard v={lead} big onPlay={setPlaying} />
                </motion.div>
              )}
              {rest.map((v) => (
                <motion.div
                  key={v.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="md:col-span-4"
                >
                  <VideoCard v={v} onPlay={setPlaying} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>

        <div className="mt-12 flex justify-center">
          <a href={links.youtube} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-line-strong px-6 py-3 text-sm font-medium transition-colors hover:bg-white/5">
            채널에서 58편 전부 보기
            <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>

      <AnimatePresence>
        {playing && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={playing.title}
            className="fixed inset-0 z-[60] grid place-items-center bg-ink/90 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPlaying(null)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="truncate font-medium">{playing.title}</p>
                <button onClick={() => setPlaying(null)} aria-label="닫기" className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 hover:bg-white/20">
                  <X size={18} />
                </button>
              </div>
              <div className="aspect-video overflow-hidden rounded-2xl border border-line bg-black">
                <iframe
                  className="size-full"
                  src={`https://www.youtube-nocookie.com/embed/${playing.id}?autoplay=1&rel=0`}
                  title={playing.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function VideoCard({ v, big, onPlay }: { v: Video; big?: boolean; onPlay: (v: Video) => void }) {
  return (
    <button type="button" onClick={() => onPlay(v)} className="group block w-full text-left">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-line bg-ink-3">
        <Image
          src={`/works/yt/${v.id}.jpg`}
          alt=""
          fill
          sizes={big ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          className="object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/30" />
        <span className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 scale-90 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow-2xl transition duration-300 group-hover:scale-100 group-hover:opacity-100 ${big ? "size-20" : "size-14"}`}>
          <Play size={big ? 26 : 20} fill="currentColor" className="ml-1" />
        </span>
        <span className="absolute left-3 top-3 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] font-medium backdrop-blur">{v.kind}</span>
      </div>
      <div className="mt-3.5 flex items-start justify-between gap-4">
        <p className={`font-medium leading-snug ${big ? "text-lg md:text-xl" : "text-[15px]"} line-clamp-2`}>{v.title}</p>
        <p className="shrink-0 pt-0.5 font-mono text-xs text-fg-3">{v.views}회 · {v.when}</p>
      </div>
    </button>
  );
}
