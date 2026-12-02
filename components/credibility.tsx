import { Reveal } from "./reveal";

const QUALITY: { title: string; body: string }[] = [
  {
    title: "Screened before delivery, not after",
    body: "Every inquiry is checked against your criteria before it reaches your team. You pay for leads that fit, not for the ones we filtered out.",
  },
  {
    title: "Sources earn their volume",
    body: "Campaigns and publishers are measured on what happens after delivery. Sources that do not produce retained clients are throttled or cut, whatever their volume.",
  },
  {
    title: "Your outcomes shape our sourcing",
    body: "Intake feedback flows back into targeting, creative, and publisher decisions, so quality improves the longer we work together.",
  },
];

export function Credibility() {
  return (
    <section id="quality" className="scroll-mt-20 border-y border-line bg-ink/75 backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="text-[15px] font-medium text-accent uppercase tracking-wider">Quality first</p>
              <h2 className="mt-5 text-[2.2rem] font-serif font-light leading-[1.12] tracking-tight text-bone sm:text-[3rem] text-balance">
                Lead quality comes first.<br className="hidden lg:inline" />Volume follows.
              </h2>
              <div className="frame-line mt-8 h-px w-24 bg-accent/50" />
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <p className="max-w-[58ch] text-[17px] leading-relaxed text-mute sm:text-[18.5px] font-light">
                Demand comes from two sources: media we run in-house on properties we
                own, and a referred network of external publishers held to the same
                qualification and consent standards. We optimize for what happens after the
                click: qualified leads, retained clients, and long-term value. Advertisers
                scale with confidence knowing every source is vetted and every lead is
                qualified before it reaches them.
              </p>
            </Reveal>

            <ul className="mt-10 divide-y divide-line border-t border-line">
              {QUALITY.map((q, j) => (
                <Reveal as="li" key={q.title} delay={0.06 * j} className="flex gap-5 py-6">
                  <span className="mt-[0.6rem] h-px w-6 shrink-0 bg-accent/70" aria-hidden="true" />
                  <div>
                    <h3 className="text-[1.2rem] font-serif font-light tracking-tight text-bone">{q.title}</h3>
                    <p className="mt-2 max-w-[52ch] text-[15.5px] leading-relaxed text-mute">{q.body}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
