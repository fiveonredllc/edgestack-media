import { Reveal } from "./reveal";

type Item = {
  title: string;
  body: string;
};

const SOURCING: Item[] = [
  {
    title: "Consumer-initiated, always",
    body:
      "Every inquiry begins with a consumer who filled out a form on a property that states plainly who will contact them and why. No incentivized traffic, no co-registration, no purchased lists.",
  },
  {
    title: "Honest advertising",
    body:
      "Our creative describes the service accurately. No guaranteed outcomes, no fabricated urgency, and nothing that presents EdgeStack as a law firm.",
  },
  {
    title: "Vetted publishers, same standard",
    body:
      "External publishers are reviewed before they send a single lead, held to the same creative and consent standards as our in-house media, and removed when they fall short.",
  },
  {
    title: "One firm, never resold",
    body:
      "A consumer who asks for help is connected to one firm. We do not resell, recycle, or re-market that inquiry to anyone else.",
  },
];

const COMPLIANCE: string[] = [
  "Plain-language TCPA disclosure and consent captured at the point of submission on every form.",
  "A TrustedForm certificate and timestamped consent record delivered with every lead.",
  "Publisher creative approved before launch and monitored throughout the campaign.",
  "Leads transmitted securely to your firm only, with consent records available to you on request.",
  "Opt-out requests honored across every property and publisher in the network.",
  "A marketing company, not a law firm: we never give legal advice or make promises about a claim.",
];

export function Sourcing() {
  return (
    <section id="sourcing" className="scroll-mt-20 border-t border-line bg-ink/60 backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[15px] font-medium text-accent uppercase tracking-wider">Ethical lead sourcing</p>
              <h2 className="mt-5 text-[2.2rem] font-serif font-light leading-[1.12] tracking-tight text-bone sm:text-[3rem] text-balance">
                Every lead starts with a consumer who asked for help
              </h2>
              <div className="frame-line mt-8 h-px w-24 bg-accent/50" />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="max-w-[58ch] text-[17px] leading-relaxed text-mute sm:text-[18.5px] font-light">
                Ethical lead sourcing is how we protect your firm&apos;s reputation and our
                own. We generate demand only from media we run ourselves or from publishers
                we have vetted, we document consent at every step, and we deliver each
                inquiry to one firm. How a lead was sourced should never be a question your
                firm has to answer.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <h3 className="text-[13.5px] font-semibold uppercase tracking-wider text-faint">How we source</h3>
            </Reveal>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {SOURCING.map((item, i) => (
                <Reveal key={item.title} delay={0.06 * i}>
                  <article className="flex h-full flex-col rounded-2xl border border-line/60 bg-panel/60 p-7 sm:p-8">
                    <span className="h-px w-10 bg-accent/70" aria-hidden="true" />
                    <h4 className="mt-5 text-[1.25rem] font-serif font-light tracking-tight text-bone">{item.title}</h4>
                    <p className="mt-3 text-[15px] leading-relaxed text-mute">{item.body}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <h3 className="text-[13.5px] font-semibold uppercase tracking-wider text-faint">Compliance practices</h3>
            </Reveal>
            <ul className="mt-6 divide-y divide-line border-t border-line">
              {COMPLIANCE.map((point, j) => (
                <Reveal as="li" key={point} delay={0.05 * j} className="flex gap-5 py-5">
                  <span className="mt-[0.45rem] h-px w-6 shrink-0 bg-accent/70" aria-hidden="true" />
                  <span className="text-[15.5px] leading-relaxed text-mute">{point}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
