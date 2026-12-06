export const locales = ["ko", "en", "ja", "zh"] as const;

export type Locale = (typeof locales)[number];

/** Language shown to visitors whose browser language is none of the above. */
export const fallbackLocale: Locale = "en";

export const hasLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** Value for <html lang> and hreflang. */
export const htmlLang: Record<Locale, string> = { ko: "ko", en: "en", ja: "ja", zh: "zh-Hans" };

/** Each language's own name, for the switcher. */
export const localeNames: Record<Locale, string> = { ko: "한국어", en: "English", ja: "日本語", zh: "简体中文" };

export const localeCodes: Record<Locale, string> = { ko: "KO", en: "EN", ja: "JA", zh: "ZH" };

/** Cookie the switcher writes so "/" reopens in the visitor's chosen language. */
export const localeCookie = "lang";
