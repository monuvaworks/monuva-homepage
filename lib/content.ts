export const contactEmail = "contact@monuvaworks.com";

export const inquiryTypes = ["영상 제작 · 뮤직비디오", "게임 · Roblox", "도구 · 소프트웨어 개발", "기타 협업"];

export const links = {
  youtube: "https://www.youtube.com/@JNote",
  radio: "https://www.youtube.com/@JNoteRadio",
  github: "https://github.com/monuvaworks",
  roblox:
    "https://www.roblox.com/share?code=af2980aa815e0545a5a16924d66aac77&type=ExperienceDetails&stamp=1793964970409",
};

export const nav = [
  { label: "Studio", href: "#studio" },
  { label: "Game", href: "#game" },
  { label: "Channel", href: "#channel" },
  { label: "Labs", href: "#labs" },
  { label: "Process", href: "#process" },
];

export type Video = {
  id: string;
  title: string;
  kind: "단편영화" | "트레일러·광고" | "뮤직비디오" | "모델 실험";
  views: string;
  when: string;
};

export const videos: Video[] = [
  { id: "ctF2zpcr-1s", title: "벽 너머로 부탁해", kind: "단편영화", views: "641", when: "1개월 전" },
  { id: "GoA1WS00wpU", title: "똑같이 시켰는데 이렇게 다르다고? — Seedance 2.5 vs Kling 3.0 Omni", kind: "모델 실험", views: "8.1천", when: "2개월 전" },
  { id: "hDeZmAVozJo", title: "VORAGO — 액션 RPG 시네마틱 트레일러", kind: "트레일러·광고", views: "141", when: "1개월 전" },
  { id: "mTnw-2VvrNo", title: "『창가의 초인종』", kind: "뮤직비디오", views: "406", when: "2개월 전" },
  { id: "wuIfD7MXkBw", title: "경계 — AI에게 세상을 만들어 달라고 했더니", kind: "단편영화", views: "382", when: "2개월 전" },
  { id: "FGyXyWQ57-E", title: "Seedance 2.5 vs Kling 4.0 — 11개 장면 직접 비교", kind: "모델 실험", views: "1.9천", when: "2주 전" },
  { id: "PBfkONrIF84", title: "BEFORE THE PROMPT — 30초 SF 콘셉트 예고편", kind: "트레일러·광고", views: "432", when: "1개월 전" },
  { id: "aJ7IzjpfYuc", title: "『잘 들어갔어?』", kind: "뮤직비디오", views: "312", when: "1개월 전" },
  { id: "DDcm8BwK1cw", title: "GPT-6한테 영화 한 편을 통째로 맡겼더니", kind: "단편영화", views: "294", when: "1개월 전" },
  { id: "VmJznmt0YVQ", title: "DEAD CITY RUN — 폐허가 된 서울에서 살아남아라", kind: "트레일러·광고", views: "154", when: "1개월 전" },
  { id: "_TdEYAM9uIs", title: "지나간 봄 — 국악 감성 뮤직비디오", kind: "뮤직비디오", views: "1천", when: "1년 전" },
  { id: "K-qmAQ5rfEA", title: "NUVA — ComfyUI와 After Effects로 만든 콘셉트 광고", kind: "트레일러·광고", views: "214", when: "1개월 전" },
  { id: "20NOEdkTQNU", title: "UTRA FAST — AI 애니메이션 단편", kind: "단편영화", views: "66", when: "2개월 전" },
  { id: "ZboXO82huSA", title: "AI로 진짜 광고처럼 — 화장품 브랜드 영상 모작", kind: "트레일러·광고", views: "824", when: "1년 전" },
];

export const channelStats = [
  { value: "58", label: "공개 영상" },
  { value: "8.1천", label: "최고 조회수" },
  { value: "4", label: "제작 장르" },
];

export type Mix = { id: string; vol: string; title: string; mood: string; views: string; when: string };

export const radio = {
  name: "JNote Radio",
  handle: "@JNoteRadio",
  tagline: "One Radio. Many Moods.",
  text: "쉬고 싶을 때, 집중해서 작업할 때, 드라이브할 때. 장르에 선을 긋지 않고 그 순간의 분위기에 맞는 음악을 AI와 여러 창작 도구로 만들어 플레이리스트로 엮습니다.",
  genres: ["Ballad", "Acoustic", "R&B", "Jazz", "City Pop", "Rock", "Electronic"],
  mixes: [
    { id: "xH3J9KywVtY", vol: "VOL.03", title: "그냥 틀어 두기 좋은 팝송", mood: "카페 · 공부 · 작업 · 2시간", views: "47", when: "8일 전" },
    { id: "Mq5DNmlmdKY", vol: "VOL.02", title: "조금 더 머물고 싶은 오후", mood: "설렘부터 밤의 위로까지", views: "122", when: "3주 전" },
    { id: "xp7hBV_zuDA", vol: "VOL.01", title: "그냥, 좋아서 듣는 노래", mood: "K-pop · R&B · Dance", views: "313", when: "4주 전" },
  ] satisfies Mix[],
};

export const game = {
  title: "등불지기",
  titleEn: "Lantern Keepers",
  logline: "낮에는 빛 정령을 모아 등불을 키우고, 밤에는 친구들과 등불 빛 안에서 어둠을 버티는 협동 생존 수집 게임.",
  rule: "등불을 5번의 밤 동안 꺼뜨리지 마라.",
  facts: [
    { k: "플레이어", v: "최대 6명 협동" },
    { k: "한 판", v: "약 20–25분" },
    { k: "목표", v: "5번의 밤 생존" },
    { k: "대상", v: "전 연령 · 점프스케어 없음" },
  ],
  loop: [
    { phase: "낮", time: "2:30", text: "숲을 탐험하며 빛 조각을 모으고 정령 알을 찾는다." },
    { phase: "준비", time: "—", text: "조각을 등불 강화, 연료, 알 부화, 빛 말뚝 중 어디에 쓸지 고른다." },
    { phase: "밤", time: "1:30–2:15", text: "빛 경계로 몰려드는 어둠 생물을 정령과 함께 밀어낸다." },
    { phase: "새벽", time: "—", text: "버틴 밤만큼 보상. 정령은 판이 끝나도 남는다." },
  ],
  creatures: ["1_shade", "2_swift", "3_brute", "4_gnawer", "5_wraith"],
};

export type Product = {
  name: string;
  status: "공개" | "개발 중";
  stack: string;
  summary: string;
  detail: string;
  href?: string;
  demo?: string;
  image?: string;
  stars?: number;
};

export const products: Product[] = [
  {
    name: "Blockshot",
    status: "공개",
    stack: "Web · Three.js",
    summary: "대본을 3D로 블로킹하고, AI 영상의 레퍼런스를 뽑는 웹 프리비즈.",
    detail: "인물 동선 · 렌즈 화각 · 컷 타이밍을 브라우저에서 검토하고 생성 모델용 참조 영상을 렌더링합니다. 사람은 UI로, AI는 JSON 스크립트로 같은 장면을 만듭니다.",
    href: "https://github.com/monuvaworks/blockshot",
    demo: "https://blockshot-eta.vercel.app",
    image: "/works/apps/blockshot.jpg",
  },
  {
    name: "Consolent",
    status: "공개",
    stack: "macOS · Swift",
    summary: "AI 코딩 CLI를 사람이 타이핑하듯 API로 조작하는 터미널 앱.",
    detail: "Claude Code, Codex, Gemini CLI 세션을 OpenAI 호환 API로 열어 자동화 파이프라인에 연결합니다.",
    href: "https://github.com/monuvaworks/consolent-swift",
    stars: 2,
  },
  {
    name: "DiskPilot",
    status: "개발 중",
    stack: "macOS · SwiftUI · MCP",
    summary: "AI 네이티브 macOS 저장공간 · 시스템 리소스 매니저.",
    detail: "SwiftUI 앱, CLI, MCP 서버를 한 몸으로. 사람도 에이전트도 같은 방식으로 디스크를 정리합니다.",
  },
  {
    name: "Speed Editor Bridge",
    status: "개발 중",
    stack: "macOS · Swift",
    summary: "DaVinci Resolve Speed Editor를 모든 편집기에서.",
    detail: "Premiere Pro, CapCut, Final Cut Pro와 macOS 전체에서 Speed Editor 조그 다이얼과 키를 씁니다.",
  },
  {
    name: "SmartMacro",
    status: "개발 중",
    stack: "macOS · SwiftUI",
    summary: "반복 작업을 기록하고 되돌려 주는 macOS 매크로 자동화.",
    detail: "",
  },
];

export const process = [
  {
    no: "01",
    title: "기획",
    en: "Write",
    text: "대본과 게임 기획서를 먼저 확정합니다. 장면이 서로의 원인이 되지 않으면 렌더하지 않습니다.",
  },
  {
    no: "02",
    title: "블로킹",
    en: "Block",
    text: "Blockshot으로 동선과 렌즈, 타이밍을 3D에서 먼저 맞춥니다. 비싼 생성 전에 싸게 틀립니다.",
  },
  {
    no: "03",
    title: "생성과 측정",
    en: "Generate · Measure",
    text: "여러 모델을 같은 장면으로 돌려 비교하고, 길이·음량·연속성을 숫자로 검수합니다.",
  },
  {
    no: "04",
    title: "출시",
    en: "Ship",
    text: "YouTube에 공개하고, Roblox에 배포하고, GitHub에 코드를 엽니다. 쓰면서 고칩니다.",
  },
];
