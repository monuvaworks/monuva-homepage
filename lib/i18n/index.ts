import ko from "./ko";
import en from "./en";
import ja from "./ja";
import zh from "./zh";
import { htmlLang, type Locale } from "./config";
import { channelData, radioData, videoData, type Ago, type VideoKind } from "../content";

export type Dict = typeof ko;

const dictionaries: Record<Locale, Dict> = { ko, en, ja, zh };

export const getDictionary = (locale: Locale): Dict => dictionaries[locale];

export type VideoItem = { id: string; kind: VideoKind; title: string; meta: string };
export type MixItem = { id: string; vol: string; title: string; mood: string; meta: string };

/**
 * Numbers and dates written the way each language writes them ("8.1천", "8.1K", "1 month ago").
 * Call on the server and pass the strings down, so client components never format with Intl
 * and can't disagree with the server's output.
 */
export function getChannelContent(locale: Locale) {
  const t = getDictionary(locale).channel;
  const tag = htmlLang[locale];
  const compact = new Intl.NumberFormat(tag, { notation: "compact", maximumFractionDigits: 1 });
  const relative = new Intl.RelativeTimeFormat(tag, { numeric: "always" });
  const meta = (views: number, [n, unit]: Ago) =>
    `${t.views.replace("{n}", compact.format(views))} · ${relative.format(-n, unit)}`;

  const videos: VideoItem[] = videoData.map((v) => ({
    id: v.id,
    kind: v.kind,
    title: t.titles[v.id] ?? v.id,
    meta: meta(v.views, v.ago),
  }));

  const mixes: MixItem[] = radioData.mixes.map((m, i) => ({
    id: m.id,
    vol: m.vol,
    title: t.radio.mixes[i].title,
    mood: t.radio.mixes[i].mood,
    meta: meta(m.views, m.ago),
  }));

  const stats = [
    { label: t.stats[0], value: String(channelData.total) },
    { label: t.stats[1], value: compact.format(channelData.topViews) },
    { label: t.stats[2], value: String(channelData.genres) },
  ];

  return { videos, mixes, stats, seeAll: t.seeAll.replace("{n}", String(channelData.total)) };
}
