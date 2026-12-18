import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Studio from "@/components/Studio";
import Game from "@/components/Game";
import Channel from "@/components/Channel";
import Labs from "@/components/Labs";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { hasLocale } from "@/lib/i18n/config";
import { getChannelContent, getDictionary } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);

  return (
    <>
      <Nav t={t.nav} locale={lang} />
      <main>
        <Hero t={t.hero} />
        <Marquee label={t.marquee.label} />
        <Studio t={t.studio} />
        <Game t={t.game} />
        <Channel t={t.channel} content={getChannelContent(lang)} />
        <Labs t={t.labs} />
        <Process t={t.process} />
        <Contact t={t.contact} inquiry={t.inquiry} />
      </main>
      <Footer t={t.footer} locale={lang} />
    </>
  );
}
