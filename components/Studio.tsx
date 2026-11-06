import { Clapperboard, Gamepad2, Music2, Boxes, Terminal, Cpu } from "lucide-react";
import Reveal from "./Reveal";
import { Wordmark } from "./Logo";

const houses = [
  {
    division: "Studio" as const,
    tag: "게임 · 영상 · 음악 · AI 콘텐츠",
    accent: "from-violet to-pink",
    glow: "bg-pink/20",
    text: "이야기를 쓰고, 화면과 소리로 완성합니다. AI 단편영화와 뮤직비디오, 하루의 분위기를 바꾸는 플레이리스트, 그리고 친구와 함께 들어가 노는 게임 세계까지.",
    items: [
      { icon: Clapperboard, label: "단편영화 · 트레일러" },
      { icon: Music2, label: "뮤직비디오 · 플레이리스트" },
      { icon: Gamepad2, label: "Roblox 게임" },
    ],
  },
  {
    division: "Labs" as const,
    tag: "AI · 소프트웨어 · 도구 · 서비스",
    accent: "from-blue to-cyan",
    glow: "bg-cyan/20",
    text: "Studio가 매일 부딪히는 문제를 도구로 풉니다. 프리비즈, 에이전트 자동화, macOS 앱. 우리가 먼저 쓰고, 쓸 만해지면 공개합니다.",
    items: [
      { icon: Boxes, label: "3D 프리비즈" },
      { icon: Terminal, label: "에이전트 자동화" },
      { icon: Cpu, label: "macOS 앱" },
    ],
  },
];

export default function Studio() {
  return (
    <section id="studio" className="gutter relative mx-auto max-w-[1400px] py-28 md:py-40">
      <Reveal>
        <p className="eyebrow mb-6">01 — About</p>
      </Reveal>
      <Reveal delay={0.05}>
        <h2 className="font-display max-w-[18ch] text-[clamp(2.2rem,5.6vw,5rem)] font-bold leading-[1.08] tracking-[-0.035em]">
          만드는 사람이 <span className="text-fg-3">도구까지</span> 만들면, 결과물이 달라집니다.
        </h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="mt-8 max-w-[44rem] text-lg leading-[1.8] text-fg-2">
          MONUVA는 두 개의 집으로 일합니다. Studio가 작품을 만들고, Labs가 그 작품을 만드는 방법을 만듭니다.
          한쪽에서 막히면 다른 쪽이 길을 냅니다. 상상력과 기술로 더 나은 세상을 만든다는 말은,
          우리에게는 이 순환을 매일 돌리는 일입니다.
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
              <p className="relative mt-6 text-[15px] font-medium text-fg">{h.tag}</p>
              <p className="relative mt-4 max-w-[30rem] leading-[1.8] text-fg-2">{h.text}</p>
              <ul className="relative mt-10 flex flex-wrap gap-2">
                {h.items.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-fg">
                    <Icon size={15} className="text-fg-2" />
                    {label}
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
