"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/utils";

export function ApexHero() {
  const container = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    offset: ["start end", "end start"],
    target: container,
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  return (
    <div className="mx-3 mt-8 mb-24 overflow-hidden rounded-4xl bg-apex-white">
      <div
        ref={container}
        className="relative flex h-[90vh] items-center justify-center overflow-hidden bg-apex-white"
        style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
      >
        {/* Floating CTA */}
        <a
          href="#intake"
          className={cn(
            "fixed right-6 bottom-6 z-50",
            "inline-flex items-center justify-center",
            "rounded-full border border-apex-navy bg-apex-white px-6 py-3.5",
            "font-sans text-xs uppercase tracking-[0.14em] text-apex-navy",
            "shadow-sm hover:bg-apex-white hover:text-apex-navy",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apex-navy/30"
          )}
        >
          Book Your Complimentary Discovery Call
        </a>

        <div className="relative z-10 flex h-full w-full flex-col justify-between p-6 md:p-12 text-white">
          <div className="flex items-start justify-between w-full">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-apex-white/90 px-4 py-3 backdrop-blur-sm">
                <Image
                  src="/new-apex-logo.svg"
                  alt="Apex Longevity MD logo"
                  width={360}
                  height={120}
                  className="h-14 w-auto md:h-16"
                  priority
                />
              </div>
            </div>

            <p
              className={cn(
                "w-[45vw] text-right font-sans text-[1.4vw] leading-relaxed",
                "tracking-wide hidden md:block"
              )}
            >
              Physician-led longevity medicine for professionals
              who expect more than normal lab results.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <h1
              className={cn(
                "font-display font-normal leading-[0.92] tracking-[-0.02em]",
                "text-[8vw] md:text-[5.5vw] uppercase max-w-[80vw]"
              )}
            >
              The Future Of Health
              <br />
              <em className="not-italic">Isn&apos;t Reactive.</em>
            </h1>

            <span className="mt-6 font-sans text-xs tracking-[0.1em] uppercase opacity-70">
              Complimentary · 20 Minutes
            </span>
          </div>
        </div>

        <div className="fixed top-[-10vh] left-0 h-[120vh] w-full -z-0">
          <motion.div className="relative h-full w-full" style={{ y }}>
            <Image
              alt="Executive architecture — Apex Longevity MD"
              fill
              priority
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1800&q=85&fit=crop"
              style={{ objectFit: "cover" }}
              className="brightness-75"
            />
            <div className="absolute inset-0 bg-apex-navy/15" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}

