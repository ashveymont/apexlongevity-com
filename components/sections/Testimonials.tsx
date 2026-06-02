"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const TESTIMONIALS = [
  {
    protocol: "Longevity & Hormone Protocol",
    quote:
      "I came in skeptical — I'd been dismissed by three doctors in two years. Dr. Reid spent 45 minutes on our first call actually listening. Twelve weeks later my energy is unrecognizable.",
    initials: "JK",
    name: "James K., 48",
    role: "Managing Partner, Private Equity",
  },
  {
    protocol: "Hormone & Cognitive Protocol",
    quote:
      "After years of being told my labs were fine, Apex found the real issue in the first consultation. My thyroid, cortisol, and hormones were technically in range — but working against each other. The difference since starting my protocol is night and day.",
    initials: "SR",
    name: "Sarah R., 41",
    role: "Founder & CEO",
  },
  {
    protocol: "Recovery & Performance Protocol",
    quote:
      "I train at a high level and recovery was always my weak point. I was losing two days a week to soreness and poor sleep. The protocol Dr. Reid built gave me those days back. My HRV is the highest it has been in four years.",
    initials: "DM",
    name: "Daniel M., 35",
    role: "Professional Athlete",
  },
  {
    protocol: "Executive Concierge Protocol",
    quote:
      "I run a 300-person company. My mental edge is non-negotiable. Dr. Reid took one look at my labs and showed me exactly why every supplement I was taking wasn't working. Three months in, I am sharper and sleeping better than my twenties.",
    initials: "MT",
    name: "Marcus T., 52",
    role: "Chief Executive Officer",
  },
] as const;

export function Testimonials() {
  return (
    <section className="bg-apex-stone py-28 px-6 md:px-20">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-apex-muted">
            Patient Outcomes
          </p>
          <h2 className="mt-6 font-display text-[44px] font-normal leading-[1.1] text-apex-navy">
            What happens when medicine finally fits.
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          {TESTIMONIALS.map((t, idx) => (
            <Reveal key={t.name} delay={idx * 0.04}>
              <div
                className={cn(
                  "rounded-lg border border-[#E5E5E3] bg-apex-white p-8"
                )}
              >
                <p className="font-sans text-[11px] uppercase tracking-[0.1em] text-apex-muted">
                  {t.protocol}
                </p>

                <p className="mt-5 font-display text-[18px] italic leading-[1.65] text-apex-navy">
                  {t.quote}
                </p>

                <div className="my-6 h-px w-full bg-[#E5E5E3]" />

                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-apex-navy font-sans text-[13px] text-white">
                    {t.initials}
                  </div>
                  <div>
                    <p className="font-sans text-[14px] font-medium text-apex-text">
                      {t.name}
                    </p>
                    <p className="font-sans text-[12px] text-apex-muted">
                      {t.role}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

