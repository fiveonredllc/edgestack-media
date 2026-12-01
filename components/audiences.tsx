import { Reveal } from "./reveal";

type Panel = {
  id: string;
  kicker: string;
  lead: string;
  points: string[];
};

const PANELS: Panel[] = [
  {
    id: "affiliates",
    kicker: "For affiliates",
    lead: "Direct and exclusive offers.",
    points: [
      "Top payouts negotiated through the network, not list rates.",
      "Exclusive and direct offers you will not find on open platforms.",
      "Performance based structures and terms built around your volume.",
    ],
  },
  {
    id: "advertisers",
    kicker: "For advertisers",
    lead: "Demand you can scale on.",
    points: [
      "Qualified, consent-documented leads matched to your intake or sales criteria.",
      "Vetted media buyers with a real track record.",
      "Performance you can measure, from teams who optimize for it.",
    ],
  },
];

export function Audiences() {
  return (
    <section className="border-t border-line bg-transparent">
      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-28">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {PANELS.map((panel) => (
            <div
              key={panel.id}
              id={panel.id}
              className="scroll-mt-24 p-8 sm:p-10 lg:p-14 bg-ink/75 backdrop-blur-md border border-line/50 rounded-3xl shadow-[0_4px_30px_rgba(0,0,0,0.5)] flex flex-col justify-between"
            >
              <div>
                <Reveal>
                  <p className="text-[15px] font-medium text-accent uppercase tracking-wider">{panel.kicker}</p>
                  <h2 className="mt-5 max-w-[16ch] text-[1.9rem] font-serif font-light leading-[1.12] tracking-tight text-bone sm:text-[2.4rem]">
                    {panel.lead}
                  </h2>
                </Reveal>

                <ul className="mt-10 divide-y divide-line border-t border-line">
                  {panel.points.map((point, j) => (
                    <Reveal as="li" key={point} delay={0.06 * j} className="flex gap-5 py-5">
                      <span className="mt-[0.45rem] h-px w-6 shrink-0 bg-accent/70" aria-hidden="true" />
                      <span className="text-[16px] leading-relaxed text-mute">{point}</span>
                    </Reveal>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

