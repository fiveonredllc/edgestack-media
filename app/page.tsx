import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Legal } from "@/components/legal";
import { Sourcing } from "@/components/sourcing";
import { Verticals } from "@/components/verticals";
import { Credibility } from "@/components/credibility";
import { Audiences } from "@/components/audiences";
import { Access } from "@/components/access";
import { Footer } from "@/components/footer";
import { VideoBackground } from "@/components/video-bg";

export default function Page() {
  return (
    <>
      <VideoBackground />
      <div className="scroll-content absolute inset-0 overflow-y-auto z-10 flex flex-col scroll-smooth">
        {/* Sentinel for the nav's IntersectionObserver (no scroll listener). */}
        <div id="nav-sentinel" className="absolute left-0 top-0 h-px w-px" aria-hidden="true" />
        <Nav />
        <main className="relative z-10 bg-transparent">
          <Hero />
          <Legal />
          <Sourcing />
          <Verticals />
          <Credibility />
          <Audiences />
          <Access />
        </main>
        <Footer />
      </div>
    </>
  );
}
