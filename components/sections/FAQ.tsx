"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";

export function FAQ() {
  return (
    <section className="bg-apex-white pt-24 pb-10 px-6 md:px-20">
      <div className="mx-auto max-w-[720px]">
        <Reveal className="text-center">
          <p className="font-sans text-[11px] uppercase tracking-[0.14em] text-apex-muted">
            Common Questions
          </p>
          <h2 className="mt-6 font-display text-[40px] font-normal leading-[1.1] text-apex-navy">
            Everything you should know before your first call.
          </h2>
        </Reveal>

        <Reveal className="mt-14" delay={0.05}>
          <Accordion type="single" collapsible>
            <AccordionItem value="q1">
              <AccordionTrigger>Is this legal?</AccordionTrigger>
              <AccordionContent>
                Yes. Apex operates within a physician-supervised telehealth
                model. All treatments are prescribed by Dr. Reid following a
                clinical consultation and dispensed through licensed 503A/503B
                compounding pharmacies — the same model used by major telehealth
                providers. Compounded medications are not FDA-approved, and we
                are transparent about this in every patient communication.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q2">
              <AccordionTrigger>Do I need existing lab work?</AccordionTrigger>
              <AccordionContent>
                No, though it helps. During your consultation, Dr. Reid
                determines which panels are appropriate. We work with national
                lab networks (LabCorp and Quest) and can coordinate testing in
                most major US cities.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q3">
              <AccordionTrigger>Which states do you serve?</AccordionTrigger>
              <AccordionContent>
                We are currently licensed to prescribe in 38 states. Your
                eligibility is confirmed during the discovery call intake. If
                you are outside our coverage area, we will let you know
                immediately.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q4">
              <AccordionTrigger>What does it cost?</AccordionTrigger>
              <AccordionContent>
                Programs are priced based on the protocol and level of
                physician oversight required. The discovery call is completely
                free. Pricing is discussed transparently during your
                consultation — no hidden fees, no automatic renewals without
                your explicit consent.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q5">
              <AccordionTrigger>
                How is this different from buying peptides online?
              </AccordionTrigger>
              <AccordionContent>
                Purchasing peptides from unregulated vendors is illegal and
                potentially dangerous. At Apex, every compound is prescribed by
                a physician, dispensed by a licensed pharmacy, and manufactured
                under GMP standards with a Certificate of Analysis. The
                difference is medical oversight, legal compliance, and
                pharmaceutical-grade quality.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="q6">
              <AccordionTrigger>
                What if I already have a primary care doctor?
              </AccordionTrigger>
              <AccordionContent>
                We complement, not replace, your existing care. Dr. Reid can
                coordinate with your PCP where appropriate. We always recommend
                maintaining your primary care relationship.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}

