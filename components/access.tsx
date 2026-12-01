import { Reveal } from "./reveal";

export function Access() {
  return (
    <section id="access" className="scroll-mt-20 border-t border-line">
      <div className="mx-auto max-w-[820px] px-5 py-28 sm:px-8 sm:py-36">
        <div className="bg-ink/75 backdrop-blur-md border border-line/50 p-8 sm:p-12 md:p-16 rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] mx-auto text-center flex flex-col items-center">
          <Reveal>
            <div className="inline-flex items-center rounded-full border border-accent/25 bg-accent/5 px-4 py-1 text-[13px] font-semibold uppercase tracking-wider text-accent mb-6 shadow-[0_0_15px_rgba(249,115,22,0.1)]">
              Access
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mx-auto max-w-[20ch] text-[2.2rem] font-serif font-light leading-[1.12] tracking-tight text-bone sm:text-[3rem]">
              By invitation only
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mx-auto mt-6 max-w-[42ch] text-[17px] leading-relaxed text-mute sm:text-[18px]">
              If you&apos;ve been invited, reach out to your EdgeStack representative. Thank you.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-[46ch] text-[15px] leading-relaxed text-faint">
              Law firms evaluating a lead or case program: your EdgeStack representative can
              walk you through qualification criteria, delivery, consent documentation and pricing.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
