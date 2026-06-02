"use client";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

const ITEMS = [
  "Physician-Led Care",
  "Board-Certified Internal Medicine",
  "Telehealth Across 38 States",
  "Personalized Protocols",
  "Ongoing Optimization",
  "503A/503B Licensed Pharmacy",
] as const;

export function TrustBar() {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <section className="relative bg-apex-stone">
      <div className="border-y border-[#E5E5E3]">
        <div className="relative h-[52px] overflow-hidden">
          {/* Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-apex-stone to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-apex-stone to-transparent z-10" />

          <Reveal className="absolute left-0 top-0 flex h-full w-[200%] items-center">
            <div className={cn("marquee-track flex w-1/2 items-center")}>
              {repeated.slice(0, repeated.length / 2).map((item, idx) => (
                <div key={`a-${idx}`} className="flex items-center">
                  <span className="px-6 font-sans text-[12px] uppercase tracking-[0.12em] text-apex-muted">
                    {item}
                  </span>
                  <span className="h-[3px] w-[3px] rounded-full bg-apex-slate/40" />
                </div>
              ))}
            </div>
            <div className={cn("marquee-track flex w-1/2 items-center")}>
              {repeated.slice(repeated.length / 2).map((item, idx) => (
                <div key={`b-${idx}`} className="flex items-center">
                  <span className="px-6 font-sans text-[12px] uppercase tracking-[0.12em] text-apex-muted">
                    {item}
                  </span>
                  <span className="h-[3px] w-[3px] rounded-full bg-apex-slate/40" />
                </div>
              ))}
            </div>
          </Reveal>

          <style jsx global>{`
            @keyframes marquee {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-50%);
              }
            }
            .marquee-track {
              animation: marquee 35s linear infinite;
            }
            .marquee-track:hover {
              animation-play-state: paused;
            }
          `}</style>
        </div>
      </div>
    </section>
  );
}

