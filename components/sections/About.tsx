"use client";

import Image from "next/image";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";

export function About() {
  return (
    <section className="bg-apex-stone py-28 px-6 md:px-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 md:grid-cols-2 md:items-start">
        <Reveal className="relative">
          <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-[#D1D5DB]">
            <Image
              src="/dralex-hadding.png"
              alt="Dr. Alex Hadding headshot"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover grayscale"
            />
            <div className="absolute inset-x-0 bottom-0 bg-[rgba(15,23,42,0.82)] p-6 backdrop-blur-sm">
              <p className="font-display text-[17px] italic leading-[1.6] text-white">
                I didn&apos;t want to practice medicine that made people not
                sick. I wanted to practice medicine that made them
                extraordinary.
              </p>
              <p className="mt-2 font-sans text-[12px] text-white/60">
                — Dr. Marcus Reid, MD
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal className="md:pl-16" delay={0.05}>
          <div className="flex items-center gap-4">
            <span className="h-px w-5 bg-apex-slate" />
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-apex-muted">
              The Physician Behind the Protocol
            </p>
          </div>

          <h2
            className={cn(
              "mt-6 max-w-[480px] font-display text-[40px] font-normal leading-[1.15] text-apex-navy"
            )}
          >
            Medicine should be personal. Dr. Reid built Apex because it
            wasn&apos;t.
          </h2>

          <div className="mt-6 space-y-4">
            <p className="font-sans text-[15px] font-light leading-[1.8] text-apex-muted">
              After twelve years in internal medicine, Dr. Reid watched
              brilliant, motivated people decline on paper that said they were
              fine. He saw the gap between what conventional medicine measures
              and what high performers actually need.
            </p>
            <p className="font-sans text-[15px] font-light leading-[1.8] text-apex-muted">
              Board-certified in Internal Medicine and a Fellow of the American
              Academy of Anti-Aging Medicine, Dr. Reid has spent the past six
              years at the intersection of precision diagnostics and
              regenerative medicine. He reads every intake personally before
              your first call.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {[
              "MD, Harvard Medical School",
              "ABIM Board-Certified",
              "A4M Fellow",
              "Telehealth · 38 States",
              "12 Years Clinical Practice",
            ].map((b) => (
              <span
                key={b}
                className="rounded-full border border-[#E5E5E3] bg-apex-white px-4 py-1.5 font-sans text-[12px] text-apex-text"
              >
                {b}
              </span>
            ))}
          </div>

          <div className="mt-9">
            <a
              href="#intake"
              className={cn(
                "inline-flex items-center justify-center",
                "border border-apex-navy px-7 py-3.5",
                "font-sans text-[12px] uppercase tracking-[0.1em] text-apex-navy",
                "transition-colors duration-200 hover:bg-apex-navy hover:text-white"
              )}
            >
              Book With Dr. Reid →
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

