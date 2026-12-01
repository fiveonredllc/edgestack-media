import { Reveal } from "./reveal";

type Vertical = {
  name: string;
  detail: string;
  featured?: boolean;
};

const VERTICALS: Vertical[] = [
  {
    name: "Legal",
    detail: "Motor vehicle accident and personal injury. Qualified leads and retained-client programs for law firms.",
    featured: true,
  },
  {
    name: "Insurance",
    detail: "Consumer insurance inquiries, qualified and consent-documented before they reach a carrier or agent.",
  },
  {
    name: "Home services",
    detail: "Home warranty and home protection. Homeowner leads qualified at the point of inquiry.",
  },
];

export function Verticals() {
  return (
    <section id="verticals" className="scroll-mt-20 border-t border-line bg-ink/60 backdrop-blur-md">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24">
        <Reveal>
          <p className="text-[15px] font-medium text-accent uppercase tracking-wider">Where we operate</p>
          <h2 className="mt-5 max-w-[22ch] text-[2rem] font-serif font-light leading-[1.12] tracking-tight text-bone sm:text-[2.6rem]">
            Regulated consumer verticals, run end to end
          </h2>
          <p className="mt-6 max-w-[58ch] text-[16.5px] leading-relaxed text-mute font-light">
            We operate our own consumer-facing properties in each vertical and qualify
            every lead the same way, whether it comes from our in-house media or a vetted
            external publisher, so consent, qualification and delivery are handled in one
            place rather than bought from a chain of intermediaries.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {VERTICALS.map((v, i) => (
            <Reveal key={v.name} delay={0.06 * i}>
              <article
                className={`flex h-full flex-col justify-between rounded-2xl border p-8 sm:p-10 backdrop-blur-md ${
                  v.featured ? "border-accent/30" : "border-line/60 bg-ink/75"
                }`}
                style={
                  v.featured
                    ? {
                        background:
                          "linear-gradient(140deg, color-mix(in srgb, var(--color-accent) 12%, transparent), rgba(12,10,9,0.8) 70%)",
                      }
                    : undefined
                }
              >
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-[1.5rem] font-serif font-light tracking-tight text-bone">{v.name}</h3>
                  {v.featured && (
                    <span className="text-[11.5px] font-semibold uppercase tracking-wider text-accent">
                      Specialization
                    </span>
                  )}
                </div>
                <p className="mt-3 max-w-[44ch] text-[15.5px] leading-relaxed text-mute">{v.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
