"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const CARDS = [
  {
    n: "01",
    title: "Your labs say normal. You know something's wrong.",
    body: "Standard reference ranges are built for average people. Apex identifies where your markers sit relative to optimal — not just acceptable.",
  },
  {
    n: "02",
    title: "Supplements without data are expensive guessing.",
    body: "Without a full diagnostic picture, you're optimizing blind. Every protocol at Apex begins with clinical insight, not trend-following.",
  },
  {
    n: "03",
    title: "Conventional medicine waits for disease. We don't.",
    body: "Apex identifies the biological markers of decline before they become symptoms — and corrects them with physician-prescribed precision.",
  },
] as const;

export function Problem() {
  return (
    <section className="bg-apex-white py-32 px-6 md:px-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="md:sticky md:top-[120px]">
            <Reveal>
              <div className="flex items-center gap-4">
              <span className="h-px w-6 bg-apex-slate" />
              <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-apex-muted">
                Why Conventional Medicine Falls Short
              </p>
              </div>

              <h2
              className={cn(
                "mt-6 max-w-[380px] font-display text-[42px] leading-[1.1] text-apex-navy",
                "font-normal md:text-[48px]"
              )}
            >
              You don&apos;t need to be sick to know something is missing.
              </h2>

              <p className="mt-6 max-w-[360px] font-sans text-[16px] font-light leading-[1.8] text-apex-muted">
              Many successful professionals experience declining energy, slower
              recovery, stubborn body composition changes, and reduced mental
              clarity long before conventional medicine identifies a problem.
              </p>
            </Reveal>
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="flex flex-col gap-6">
            {CARDS.map((c) => (
              <Reveal key={c.n}>
                <div
                  className={cn(
                    "rounded-lg border border-[#E5E5E3] bg-apex-white p-8",
                    "transition-colors duration-200 hover:border-apex-slate"
                  )}
                >
                  <p className="font-sans text-[11px] tracking-widest text-apex-muted">
                    {c.n}
                  </p>
                  <h3 className="mt-4 font-display text-[22px] font-normal text-apex-navy">
                    {c.title}
                  </h3>
                  <p className="mt-3 font-sans text-[15px] font-light leading-[1.75] text-apex-muted">
                    {c.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

