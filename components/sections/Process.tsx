"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const STEPS = [
  {
    n: "01",
    title: "Discovery Call",
    body: "A complimentary 20-minute conversation with our care team. We review your goals and health history to determine candidacy. No pitch. No pressure.",
    tag: "Free · 20 min",
  },
  {
    n: "02",
    title: "Physician Consultation",
    body: "A comprehensive video consultation with Dr. Reid. Your health history, labs, and goals are reviewed in full. Every treatment decision is made here.",
    tag: "Video · 45 min",
  },
  {
    n: "03",
    title: "Your Personalized Protocol",
    body: "If clinically appropriate, Dr. Reid prescribes your treatment plan. Compounded medications are dispensed through our licensed pharmacy and shipped to you.",
    tag: "Delivered in 3–5 days",
  },
  {
    n: "04",
    title: "Ongoing Optimization",
    body: "Regular check-ins, biomarker tracking, and protocol adjustments ensure your results continue improving as your biology evolves.",
    tag: "Monthly & Quarterly",
  },
] as const;

export function Process() {
  return (
    <section className="bg-apex-stone py-28 px-6 md:px-20">
      <div className="mx-auto max-w-6xl">
        <Reveal className="text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-apex-muted">
            The Apex Process
          </p>
          <h2 className="mx-auto mt-6 max-w-[560px] font-display text-[44px] font-normal leading-[1.1] text-apex-navy">
            From first call to optimized protocol in 7 days.
          </h2>
        </Reveal>

        <div className="mt-14 bg-[#E5E5E3] p-px">
          <div className="grid grid-cols-1 gap-px md:grid-cols-2 xl:grid-cols-4">
            {STEPS.map((s, idx) => (
              <Reveal key={s.n} delay={idx * 0.05}>
                <div
                  className={cn(
                    "bg-apex-stone p-10",
                    idx !== STEPS.length - 1 &&
                      "xl:border-r xl:border-[#E5E5E3]"
                  )}
                >
                  <p className="font-sans text-[11px] uppercase tracking-[0.2em] text-apex-muted">
                    {s.n}
                  </p>
                  <div className="h-12" />
                  <h3 className="font-display text-[22px] font-normal text-apex-navy">
                    {s.title}
                  </h3>
                  <p className="mt-3 font-sans text-[14px] font-light leading-[1.75] text-apex-muted">
                    {s.body}
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <span className="h-px w-4 bg-apex-slate" />
                    <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-apex-muted">
                      {s.tag}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

