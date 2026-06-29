import { Reveal } from "./reveal";

export function Credibility() {
  return (
    <section className="border-y border-line bg-ink/75 backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <h2 className="text-[2.2rem] font-serif font-light leading-[1.12] tracking-tight text-bone sm:text-[3rem] text-balance">
                Vetted distribution.<br className="hidden lg:inline" />Built for quality
              </h2>
              <div className="frame-line mt-8 h-px w-24 bg-accent/50" />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="max-w-[58ch] text-[17px] leading-relaxed text-mute sm:text-[18.5px] font-light">
                We operate exclusively by referrals to ensure network integrity.
                Performance-driven at our core, we optimize our traffic for deeper-funnel
                performance and long-term customer value, rather than just delivering
                top-of-funnel access. Advertisers scale with confidence knowing their
                budgets are managed by experienced and trusted media buyers.
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}


