import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Plus_Jakarta_Sans, Noto_Sans_KR, Noto_Sans_JP, Noto_Sans_SC } from "next/font/google";
import "../globals.css";
import { hasLocale, htmlLang, locales, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

// One CJK face per language, all under the same variable; only the page's own is applied to <html>.
// A Korean face would draw Japanese and Chinese characters with the wrong glyph shapes.
const notoKR = Noto_Sans_KR({ variable: "--font-noto", subsets: ["latin"], display: "swap", preload: false });
const notoJP = Noto_Sans_JP({ variable: "--font-noto", subsets: ["latin"], display: "swap", preload: false });
const notoSC = Noto_Sans_SC({ variable: "--font-noto", subsets: ["latin"], display: "swap", preload: false });
const bodyFont: Record<Locale, string> = {
  ko: notoKR.variable,
  en: notoKR.variable,
  ja: notoJP.variable,
  zh: notoSC.variable,
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta;
  return {
    metadataBase: new URL("https://monuvaworks.com"),
    title: t.title,
    description: t.description,
    alternates: {
      canonical: `/${lang}`,
      languages: {
        ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}`])),
        "x-default": "/en",
      },
    },
    openGraph: {
      title: "MONUVA",
      description: t.description,
      url: `/${lang}`,
      locale: htmlLang[lang],
      images: ["/works/game/01_night_camp.jpg"],
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#07090F",
  viewportFit: "cover",
};

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <html lang={htmlLang[lang]} className={`${jakarta.variable} ${bodyFont[lang]}`}>
      <body>{children}</body>
    </html>
  );
}
