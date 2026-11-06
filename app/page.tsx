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

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Studio />
        <Game />
        <Channel />
        <Labs />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
