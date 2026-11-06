import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const noto = Noto_Sans_KR({
  variable: "--font-noto",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://monuvaworks.com"),
  title: "MONUVA — Imagine Better. Create Better.",
  description:
    "상상력과 기술로 더 나은 세상을 만든다. MONUVA는 AI 단편영화와 뮤직비디오, Roblox 게임, 그리고 그것을 만드는 도구까지 직접 만드는 크리에이티브 테크 스튜디오입니다.",
  openGraph: {
    title: "MONUVA",
    description: "Imagine Better. Create Better.",
    images: ["/works/game/01_night_camp.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#07090F",
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${jakarta.variable} ${noto.variable}`}>
      <body>{children}</body>
    </html>
  );
}
