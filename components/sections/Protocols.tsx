"use client";

import {
  Activity,
  BarChart2,
  Brain,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const CARDS = [
  {
    icon: Activity,
    name: "Longevity & Anti-Aging",
    tagline: "Slow biological aging at the cellular level.",
    includes: [
      "Full longevity biomarker panel",
      "NAD+ replenishment therapy",
      "Biological age tracking",
    ],
  },
  {
    icon: TrendingUp,
    name: "Body Composition & Metabolic",
    tagline: "Physician-supervised fat loss without the crash.",
    includes: [
      "Comprehensive metabolic panel",
      "GLP-1 support where appropriate",
      "Body composition tracking",
    ],
  },
  {
    icon: Zap,
    name: "Recovery & Performance",
    tagline: "Return to the sport. Stay in the game.",
    includes: [
      "Inflammatory marker panel",
      "Tissue repair protocols",
      "Sleep & HRV optimization",
    ],
  },
  {
    icon: BarChart2,
    name: "Hormone Optimization",
    tagline: "Restore what time quietly took.",
    includes: [
      "Full hormonal blood panel",
      "Bioidentical TRT / HRT",
      "Ongoing dosage calibration",
    ],
  },
  {
    icon: Brain,
    name: "Cognitive Enhancement",
    tagline: "Sharpen the instrument you rely on most.",
    includes: [
      "Neuro-inflammatory markers",
      "Nootropic protocols",
      "Circadian rhythm optimization",
    ],
  },
  {
    icon: Star,
    name: "Executive Concierge",
    tagline: "Your personal physician. Available when you need it.",
    includes: [
      "Direct access to Dr. Reid",
      "Priority scheduling",
      "Quarterly strategic reviews",
    ],
    featured: true,
  },
] satisfies ReadonlyArray<{
  icon: typeof Activity;
  name: string;
  tagline: string;
  includes: readonly string[];
  featured?: boolean;
}>;

export function Protocols() {
  return (
    <section className="bg-apex-white py-28 px-6 md:px-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-apex-muted">
            Programs & Protocols
          </p>
          <h2 className="mt-6 max-w-[600px] font-display text-[44px] font-normal leading-[1.1] text-apex-navy">
            Precision medicine for every dimension of performance.
          </h2>
          <p className="mt-4 max-w-[640px] font-sans text-[15px] font-light leading-[1.75] text-apex-muted">
            All programs begin with a physician consultation. No protocol is
            prescribed without a full clinical review.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {CARDS.map((c, idx) => {
            const Icon = c.icon;
            return (
              <Reveal key={c.name} delay={idx * 0.04}>
                <div
                  className={cn(
                    "cursor-pointer rounded-lg border bg-apex-white p-8 transition-colors duration-200",
                    c.featured ? "border-apex-navy" : "border-[#E5E5E3]",
                    "hover:border-apex-navy"
                  )}
                >
                  <Icon className="h-5 w-5 text-apex-slate" />
                  <h3 className="mt-6 font-display text-[20px] font-normal text-apex-navy">
                    {c.name}
                  </h3>
                  <p className="mt-1 font-sans text-[13px] italic text-apex-muted">
                    {c.tagline}
                  </p>

                  <div className="my-5 h-px w-full bg-[#E5E5E3]" />

                  <ul className="flex flex-col gap-2">
                    {c.includes.map((item) => (
                      <li
                        key={item}
                        className="font-sans text-[13px] font-light text-apex-muted"
                      >
                        <span className="mr-2 text-apex-slate">—</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

