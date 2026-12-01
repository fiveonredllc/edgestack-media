import { Reveal } from "./reveal";

type Pillar = {
  title: string;
  body: string;
};

const PILLARS: Pillar[] = [
  {
    title: "Screened to your intake criteria",
    body:
      "Every claimant is qualified against the criteria your firm sets: accident date, injuries and treatment, fault, insurance, and current representation. Claimants who do not meet them never reach your intake team.",
  },
  {
    title: "Consent you can prove",
    body:
      "Each lead carries a TrustedForm certificate and a timestamped TCPA disclosure recorded at the point of submission, so every contact your firm makes is documented and defensible.",
  },
  {
    title: "Exclusive, real-time delivery",
    body:
      "Qualified leads and signed cases post to your CRM or intake desk the moment they clear screening. They are delivered to one firm and never resold.",
  },
  {
    title: "Flat pricing, independent of outcome",
    body:
      "Per-lead and per-case pricing with clear return terms. Our fee is a marketing cost, never a share of any recovery, so the engagement stays inside your ethics rules.",
  },
];

export function Legal() {
  return (
    <section id="legal" className="scroll-mt-20 border-t border-line bg-ink/75 backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[15px] font-medium text-accent uppercase tracking-wider">For law firms</p>
              <h2 className="mt-5 text-[2.2rem] font-serif font-light leading-[1.12] tracking-tight text-bone sm:text-[3rem] text-balance">
                Qualified leads and signed cases, delivered to your intake
              </h2>
              <div className="frame-line mt-8 h-px w-24 bg-accent/50" />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="max-w-[58ch] text-[17px] leading-relaxed text-mute sm:text-[18.5px] font-light">
                EdgeStack specializes in legal lead generation. We own and operate the
                consumer properties, run the media in-house and through vetted external
                publishers, screen every claimant, document consent, and deliver qualified
                leads and retained cases to your firm. Motor vehicle
                accident is our lead practice area, with additional practice areas available
                on request.
              </p>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-8 inline-flex items-center rounded-full border border-accent/25 bg-accent/5 px-4 py-1.5 text-[13px] font-semibold uppercase tracking-wider text-accent">
                Lead practice area: Motor vehicle accident
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {PILLARS.map((pillar, i) => (
            <Reveal key={pillar.title} delay={0.06 * i}>
              <article className="flex h-full flex-col rounded-2xl border border-line/60 bg-panel/60 p-8 sm:p-10">
                <span className="h-px w-10 bg-accent/70" aria-hidden="true" />
                <h3 className="mt-6 text-[1.35rem] font-serif font-light tracking-tight text-bone">
                  {pillar.title}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[15.5px] leading-relaxed text-mute">
                  {pillar.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
