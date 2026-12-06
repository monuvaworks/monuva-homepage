// Facts that are the same in every language. All visible copy lives in lib/i18n/<locale>.ts.

export const contactEmail = "contact@monuvaworks.com";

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

export type VideoKind = "film" | "ad" | "mv" | "lab";
export type Ago = [number, "day" | "week" | "month" | "year"];

/** J Note videos, in display order. Titles are in each dictionary under channel.titles[id]. */
export const videoData: { id: string; kind: VideoKind; views: number; ago: Ago }[] = [
  { id: "VmJznmt0YVQ", kind: "film", views: 154, ago: [1, "month"] },
  { id: "ctF2zpcr-1s", kind: "film", views: 641, ago: [1, "month"] },
  { id: "GoA1WS00wpU", kind: "lab", views: 8100, ago: [2, "month"] },
  { id: "hDeZmAVozJo", kind: "ad", views: 141, ago: [1, "month"] },
  { id: "mTnw-2VvrNo", kind: "mv", views: 406, ago: [2, "month"] },
  { id: "wuIfD7MXkBw", kind: "film", views: 382, ago: [2, "month"] },
  { id: "FGyXyWQ57-E", kind: "lab", views: 1900, ago: [2, "week"] },
  { id: "PBfkONrIF84", kind: "ad", views: 432, ago: [1, "month"] },
  { id: "aJ7IzjpfYuc", kind: "mv", views: 312, ago: [1, "month"] },
  { id: "DDcm8BwK1cw", kind: "film", views: 294, ago: [1, "month"] },
  { id: "_TdEYAM9uIs", kind: "mv", views: 1000, ago: [1, "year"] },
  { id: "K-qmAQ5rfEA", kind: "ad", views: 214, ago: [1, "month"] },
  { id: "20NOEdkTQNU", kind: "film", views: 66, ago: [2, "month"] },
  { id: "ZboXO82huSA", kind: "ad", views: 824, ago: [1, "year"] },
];

export const channelData = { total: 58, topViews: 8100, genres: 4 };

export const radioData = {
  name: "JNote Radio",
  handle: "@JNoteRadio",
  tagline: "One Radio. Many Moods.",
  genres: ["Ballad", "Acoustic", "R&B", "Jazz", "City Pop", "Rock", "Electronic"],
  /** Titles and moods are in each dictionary under channel.radio.mixes, same order. */
  mixes: [
    { id: "xH3J9KywVtY", vol: "VOL.03", views: 47, ago: [8, "day"] },
    { id: "Mq5DNmlmdKY", vol: "VOL.02", views: 122, ago: [3, "week"] },
    { id: "xp7hBV_zuDA", vol: "VOL.01", views: 313, ago: [4, "week"] },
  ] satisfies { id: string; vol: string; views: number; ago: Ago }[],
};

export const gameData = {
  /** Phase names and text are in each dictionary under game.loop, same order. */
  loop: [
    { night: false, time: "2:30" },
    { night: false, time: "" },
    { night: true, time: "1:30–2:15" },
    { night: false, time: "" },
  ],
  creatures: ["1_shade", "2_swift", "3_brute", "4_gnawer", "5_wraith"],
};

/** Summaries and details are in each dictionary under labs.products[name]. */
export const productData: {
  name: string;
  live: boolean;
  stack: string;
  href?: string;
  demo?: string;
  image?: string;
  stars?: number;
}[] = [
  {
    name: "Blockshot",
    live: true,
    stack: "Web · Three.js",
    href: "https://github.com/monuvaworks/blockshot",
    demo: "https://blockshot-eta.vercel.app",
    image: "/works/apps/blockshot.jpg",
  },
  {
    name: "Consolent",
    live: true,
    stack: "macOS · Swift",
    href: "https://github.com/monuvaworks/consolent-swift",
    stars: 2,
  },
  { name: "DiskPilot", live: false, stack: "macOS · SwiftUI · MCP" },
  { name: "Speed Editor Bridge", live: false, stack: "macOS · Swift" },
  { name: "SmartMacro", live: false, stack: "macOS · SwiftUI" },
];

/** Titles and text are in each dictionary under process.steps, same order. */
export const processData = [
  { no: "01", en: "Write" },
  { no: "02", en: "Block" },
  { no: "03", en: "Generate · Measure" },
  { no: "04", en: "Ship" },
];
