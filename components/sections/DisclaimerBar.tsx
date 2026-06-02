"use client";

import { cn } from "@/lib/utils";

export function DisclaimerBar() {
  return (
    <section className="bg-[#F0EFEB] border-t border-[#E5E5E3] py-5 px-6 md:px-20">
      <p
        className={cn(
          "mx-auto max-w-[900px] text-center",
          "font-sans text-[11.5px] leading-[1.75] text-apex-muted"
        )}
      >
        <span className="font-medium text-apex-text">Medical Disclaimer:</span>{" "}
        Apex Longevity MD provides physician-supervised telehealth
        consultations. All compounded medications are prescribed by a licensed
        physician and dispensed through licensed 503A/503B compounding
        pharmacies. Compounded medications are not FDA-approved. This website
        does not constitute medical advice. Individual results vary. Apex
        Longevity MD is not a substitute for your primary care provider.
      </p>
    </section>
  );
}

