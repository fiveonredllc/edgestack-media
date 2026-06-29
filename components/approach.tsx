import Image from "next/image";
import { Reveal } from "./reveal";

export function Approach() {
  return (
    <section id="approach" className="scroll-mt-20 border-t border-line bg-panel/40">
      <div className="mx-auto max-w-[1320px] px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <h2 className="max-w-[20ch] text-[2rem] font-serif font-light leading-[1.12] tracking-tight text-bone sm:text-[3rem]">
            What the network is built on.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-4 lg:grid-cols-12 lg:grid-rows-2">
          {/* Cell A: large, real image. */}
          <Reveal className="lg:col-span-7 lg:row-span-2">
            <article className="group relative flex h-full min-h-[22rem] flex-col justify-end overflow-hidden rounded-2xl border border-line p-8 sm:p-10">
              <Image
                src="https://picsum.photos/seed/edgestack-relationships/1100/1200"
                alt="Low-light interior design curves"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover grayscale transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
              <div className="relative">
                <h3 className="text-[1.5rem] font-serif font-light tracking-tight text-bone">
                  Decades of relationship building
                </h3>
                <p className="mt-3 max-w-[40ch] text-[15.5px] leading-relaxed text-mute">
                  We spent years connecting top-tier traffic sources with high-converting
                  offers. This established groundwork is our product—something that cannot
                  be quickly replicated by automated platforms.
                </p>
              </div>
            </article>
          </Reveal>

          {/* Cell B: accent-tinted gradient. */}
          <Reveal delay={0.08} className="lg:col-span-5">
            <article
              className="flex h-full min-h-[10rem] flex-col justify-between rounded-2xl border border-accent/25 p-8 sm:p-10 backdrop-blur-md"
              style={{
                background:
                  "linear-gradient(140deg, color-mix(in srgb, var(--color-accent) 14%, transparent), rgba(12,10,9,0.75) 70%)",
              }}
            >
              <h3 className="text-[1.5rem] font-serif font-light tracking-tight text-bone">
                Aligned incentives
              </h3>
              <p className="mt-3 max-w-[42ch] text-[15.5px] leading-relaxed text-mute">
                Performance based terms mean everyone is paid to make the numbers
                work, not to fill a pipeline.
              </p>
            </article>
          </Reveal>

          {/* Cell C: solid tinted panel. */}
          <Reveal delay={0.14} className="lg:col-span-5">
            <article className="flex h-full min-h-[10rem] flex-col justify-between rounded-2xl border border-line bg-ink/75 backdrop-blur-md p-8 sm:p-10">
              <h3 className="text-[1.5rem] font-serif font-light tracking-tight text-bone">
                Quiet by design
              </h3>
              <p className="mt-3 max-w-[42ch] text-[15.5px] leading-relaxed text-mute">
                A private network with no public roster. Reputations stay
                protected, and the best offers stay where they perform.
              </p>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}


