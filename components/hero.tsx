import { Reveal } from "./reveal";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-end justify-center overflow-hidden pt-36 pb-[22vh]"
    >

      <div className="relative z-10 mx-auto max-w-[1000px] px-6 text-center">
        {/* Heading */}
        <Reveal>
          <h1 className="font-serif text-[2.85rem] sm:text-6xl md:text-[5.25rem] font-light leading-[1.02] tracking-normal text-bone max-w-[20ch] mx-auto text-balance">
            Propel your business<br />
            to the absolute peak
          </h1>
        </Reveal>

        {/* Subhead */}
        <Reveal delay={0.06}>
          <p className="mt-8 max-w-[56ch] text-[16px] sm:text-[18px] leading-relaxed text-bone/90 font-sans mx-auto text-balance font-light">
            A private performance network delivering qualified, consent-verified leads
            across regulated consumer verticals. Specializing in legal and insurance.
          </p>
        </Reveal>

        {/* Pill Alert Capsule */}
        <Reveal delay={0.14}>
          <div className="mt-10 inline-flex items-center rounded-full border border-accent/25 bg-accent/5 px-4 py-1.5 text-[13.5px] font-semibold uppercase tracking-wider text-accent shadow-[0_0_15px_rgba(249,115,22,0.1)]">
            By invitation only
          </div>
        </Reveal>
      </div>
    </section>
  );
}

