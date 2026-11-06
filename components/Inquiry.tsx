"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, Mail, X } from "lucide-react";
import { contactEmail, inquiryTypes } from "@/lib/content";

const field =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-[15px] text-fg placeholder:text-fg-3 outline-none transition focus:border-violet focus:bg-white/[0.05]";

export default function Inquiry() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);
  const [type, setType] = useState(inquiryTypes[0]);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sync = () => {
      if (window.location.hash === "#inquiry") {
        setOpen(true);
        requestAnimationFrame(() => wrap.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.('a[href="#inquiry"]')) setOpen(true);
    };
    sync();
    window.addEventListener("hashchange", sync);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contactEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") ?? "").trim();
    const subject = `[MONUVA 협업 문의] ${type} — ${name}`;
    const body = [
      `이름 / 회사: ${name}`,
      `회신 받을 메일: ${String(f.get("email") ?? "").trim()}`,
      `문의 유형: ${type}`,
      `일정 · 예산: ${String(f.get("scope") ?? "").trim() || "미정"}`,
      "",
      String(f.get("message") ?? "").trim(),
    ].join("\n");
    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  };

  return (
    <div ref={wrap} id="inquiry" className="mx-auto mt-14 max-w-3xl scroll-mt-28">
      <div className="flex flex-col items-center gap-4">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="inquiry-form"
          className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-fg px-8 py-4 text-base font-semibold text-ink shadow-[0_0_60px_-10px_rgba(122,92,255,0.8)] transition-transform hover:scale-[1.03]"
        >
          <Mail size={18} />
          협업 문의하기
          <ArrowRight size={18} className={`transition-transform ${open ? "rotate-90" : "group-hover:translate-x-1"}`} />
        </button>
        <div className="flex items-center gap-2 text-sm text-fg-2">
          <span className="select-all font-mono">{contactEmail}</span>
          <button
            type="button"
            onClick={copy}
            aria-label="메일 주소 복사"
            className="grid size-8 place-items-center rounded-full text-fg-3 transition-colors hover:bg-white/10 hover:text-fg"
          >
            {copied ? <Check size={15} className="text-cyan" /> : <Copy size={15} />}
          </button>
          <span className="sr-only" aria-live="polite">{copied ? "복사했습니다" : ""}</span>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id="inquiry-form"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <form
              onSubmit={submit}
              className="relative mt-8 rounded-[28px] border border-line bg-ink-2/80 p-6 text-left backdrop-blur-xl md:p-10"
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="문의 양식 닫기"
                className="absolute right-4 top-4 grid size-9 place-items-center rounded-full text-fg-3 hover:bg-white/10 hover:text-fg"
              >
                <X size={18} />
              </button>
              <p className="font-display text-2xl font-bold">어떤 걸 같이 만들까요?</p>
              <p className="mt-2 text-sm leading-[1.7] text-fg-2">보내 주신 내용은 {contactEmail}에서 직접 확인하고 답장드립니다.</p>

              <fieldset className="mt-8">
                <legend className="mb-3 text-sm font-medium text-fg-2">문의 유형</legend>
                <div className="flex flex-wrap gap-2">
                  {inquiryTypes.map((t) => (
                    <label
                      key={t}
                      className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-cyan ${
                        type === t ? "border-fg bg-fg text-ink" : "border-line text-fg-2 hover:border-line-strong hover:text-fg"
                      }`}
                    >
                      <input type="radio" name="type" value={t} checked={type === t} onChange={() => setType(t)} className="sr-only" />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium text-fg-2">
                  이름 / 회사
                  <input name="name" required autoComplete="name" placeholder="홍길동 / MONUVA" className={field} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-fg-2">
                  회신 받을 메일
                  <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={field} />
                </label>
              </div>
              <label className="mt-4 grid gap-2 text-sm font-medium text-fg-2">
                <span>
                  일정 · 예산 <span className="font-normal text-fg-3">(선택)</span>
                </span>
                <input name="scope" placeholder="예: 12월 중 공개, 30초 영상 1편" className={field} />
              </label>
              <label className="mt-4 grid gap-2 text-sm font-medium text-fg-2">
                내용
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="만들고 싶은 것, 참고 자료 링크, 궁금한 점을 적어 주세요."
                  className={`${field} resize-y`}
                />
              </label>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-[1.7] text-fg-3">
                  보내기를 누르면 메일 앱이 열리고 내용이 채워집니다.
                  <br className="hidden sm:block" /> 메일 앱에서 한 번 더 전송해 주세요.
                </p>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet to-blue px-7 py-3.5 font-semibold text-white transition-transform hover:scale-[1.03]"
                >
                  메일로 보내기 <ArrowRight size={16} />
                </button>
              </div>

              {opened && (
                <p role="status" className="mt-6 rounded-xl border border-line bg-white/[0.03] p-4 text-sm leading-[1.7] text-fg-2">
                  메일 앱이 열리지 않았다면 위 주소를 복사해 <span className="text-fg">{contactEmail}</span>로 직접 보내 주세요.
                </p>
              )}
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
