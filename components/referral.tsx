import { Reveal } from "./reveal";

export function Referral() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-[1320px] px-5 py-28 sm:px-8 sm:py-36">
        <div className="flex justify-center">
          <div className="bg-ink/75 backdrop-blur-md border border-line/50 p-8 sm:p-12 md:p-16 rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] max-w-[820px] mx-auto text-center flex flex-col items-center">
            <Reveal>
              <div className="frame-line mb-12 h-px w-24 mx-auto" />
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="max-w-[18ch] text-[2rem] font-serif font-light leading-[1.12] tracking-tight text-bone sm:text-[3.25rem]">
                Vetted distribution.<br />Built for quality
              </h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="mt-8 text-[17px] leading-relaxed text-mute sm:text-[18px]">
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


