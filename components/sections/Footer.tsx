"use client";

import { cn } from "@/lib/utils";

const programs = [
  "Longevity & Anti-Aging",
  "Body Composition",
  "Recovery & Performance",
  "Hormone Optimization",
  "Cognitive Enhancement",
  "Executive Concierge",
] as const;

const legal = [
  "Privacy Policy",
  "Terms of Use",
  "Medical Disclaimer",
  "Patient Policies",
  "HIPAA Notice",
] as const;

export function Footer() {
  return (
    <footer className="bg-apex-navy px-6 pt-16 md:px-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-3">
        <div>
          <p className="font-display text-[20px] font-normal text-white">
            Apex Longevity MD
          </p>
          <p className="mt-3 max-w-[240px] font-sans text-[13px] font-light leading-[1.65] text-white/50">
            Physician-led precision medicine for professionals who refuse to
            accept decline as inevitable.
          </p>
        </div>

        <div>
          <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.14em] text-white/40">
            Programs
          </p>
          <div className="flex flex-col gap-3">
            {programs.map((p) => (
              <a
                key={p}
                href="#"
                className={cn(
                  "font-sans text-[13px] font-light text-white/60",
                  "transition-colors duration-200 hover:text-white"
                )}
              >
                {p}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 font-sans text-[11px] uppercase tracking-[0.14em] text-white/40">
            Legal
          </p>
          <div className="flex flex-col gap-3">
            {legal.map((l) => (
              <a
                key={l}
                href="#"
                className={cn(
                  "font-sans text-[13px] font-light text-white/60",
                  "transition-colors duration-200 hover:text-white"
                )}
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-white/[0.08]" />

      <div className="mx-auto flex max-w-6xl flex-col gap-3 py-5 md:flex-row md:items-center md:justify-between">
        <p className="font-sans text-[12px] text-white/35">
          © 2026 Apex Longevity MD. All rights reserved.
        </p>
        <div className="flex gap-5">
          {["Privacy", "Terms", "Disclaimer"].map((i) => (
            <a
              key={i}
              href="#"
              className="font-sans text-[12px] text-white/35 transition-colors duration-200 hover:text-white/70"
            >
              {i}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}

