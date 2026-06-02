"use client";

import { Check } from "lucide-react";
import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { cn } from "@/lib/utils";

const schema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  email: z.string().email("Enter a valid email"),
  age: z.string().min(1, "Required"),
  state: z.string().min(2, "Required"),
  goal: z.string().min(1, "Required"),
});

type FormValues = z.infer<typeof schema>;

const STATES = [
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
] as const;

const GOALS = [
  "Energy & fatigue",
  "Body composition",
  "Athletic recovery",
  "Hormone balance",
  "Cognitive clarity",
  "General longevity",
  "Not sure, want guidance",
] as const;

export function IntakeForm() {
  const [submitted, setSubmitted] = useState<FormValues | null>(null);

  const defaultValues = useMemo<FormValues>(
    () => ({
      firstName: "",
      lastName: "",
      email: "",
      age: "",
      state: "",
      goal: "",
    }),
    []
  );

  const form = useForm<FormValues>({
    defaultValues,
    resolver: zodResolver(schema),
  });

  function onSubmit(values: FormValues) {
    // Mock submission only
    console.log(values);
    setSubmitted(values);
  }

  const inputBase = cn(
    "w-full bg-transparent",
    "border-0 border-b border-[#E5E5E3] rounded-none",
    "py-3 px-0",
    "font-sans text-[15px] text-apex-text placeholder:text-apex-muted/50",
    "focus:outline-none focus:border-apex-navy"
  );

  const labelBase = "block font-sans text-[11px] uppercase tracking-[0.08em] text-apex-muted mb-2";

  return (
    <section id="intake" className="bg-apex-navy pt-14 pb-10 px-6 md:px-20">
      <div className="mx-auto max-w-5xl">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="h-px w-5 bg-white/20" />
            <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-white/50">
              Begin Your Protocol
            </p>
          </div>

          <h2 className="mx-auto mt-6 max-w-[520px] font-display text-[40px] font-normal leading-[1.15] text-white">
            Tell us about yourself. We&apos;ll handle <em>the rest.</em>
          </h2>

          <p className="mx-auto mt-5 max-w-[620px] font-sans text-[15px] font-light leading-[1.75] text-white/60">
            Your intake is reviewed by Dr. Reid personally — not a chatbot, not
            a care coordinator. Expect a response within 24 hours.
          </p>

          <ul className="mx-auto mt-9 flex max-w-[520px] flex-col gap-4 text-left">
            {[
              "No commitment — the discovery call is free",
              "Reviewed by Dr. Reid personally before your call",
              "HIPAA-compliant — your information is never shared",
              "Response within 24 hours",
            ].map((t) => (
              <li key={t} className="flex items-start gap-3">
                <Check className="mt-0.5 h-4 w-4 text-white/70" />
                <span className="font-sans text-[14px] font-light leading-[1.6] text-white/70">
                  {t}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex justify-center">
          <div className="w-full max-w-[640px] rounded-lg border border-white/10 bg-apex-white p-10 shadow-sm">
          {submitted ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <p className="font-display text-[22px] italic text-apex-navy">
                Thank you, {submitted.firstName}. Dr. Reid will be in touch
                within 24 hours.
              </p>
            </div>
          ) : (
            <>
              <h3 className="font-display text-[24px] font-normal text-apex-navy">
                Begin your intake
              </h3>
              <p className="mt-1 font-sans text-[13px] text-apex-muted">
                Takes about 3 minutes
              </p>

              <form
                className="mt-8 space-y-6"
                onSubmit={form.handleSubmit(onSubmit)}
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className={labelBase} htmlFor="firstName">
                      First Name
                    </label>
                    <input
                      id="firstName"
                      className={inputBase}
                      {...form.register("firstName")}
                    />
                  </div>
                  <div>
                    <label className={labelBase} htmlFor="lastName">
                      Last Name
                    </label>
                    <input
                      id="lastName"
                      className={inputBase}
                      {...form.register("lastName")}
                    />
                  </div>
                </div>

                <div>
                  <label className={labelBase} htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    className={inputBase}
                    {...form.register("email")}
                  />
                </div>

                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <label className={labelBase} htmlFor="age">
                      Age
                    </label>
                    <input
                      id="age"
                      inputMode="numeric"
                      className={inputBase}
                      {...form.register("age")}
                    />
                  </div>
                  <div className="relative">
                    <label className={labelBase} htmlFor="state">
                      State
                    </label>
                    <select
                      id="state"
                      className={cn(inputBase, "appearance-none pr-8")}
                      {...form.register("state")}
                    >
                      <option value="">Select</option>
                      {STATES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                    <span className="pointer-events-none absolute bottom-4 right-0 text-apex-muted">
                      ▾
                    </span>
                  </div>
                </div>

                <div className="relative">
                  <label className={labelBase} htmlFor="goal">
                    Primary Goal
                  </label>
                  <select
                    id="goal"
                    className={cn(inputBase, "appearance-none pr-8")}
                    {...form.register("goal")}
                  >
                    <option value="">Select</option>
                    {GOALS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  <span className="pointer-events-none absolute bottom-4 right-0 text-apex-muted">
                    ▾
                  </span>
                </div>

                <button
                  type="submit"
                  className={cn(
                    "mt-2 w-full rounded-sm bg-apex-navy py-4",
                    "font-sans text-[12px] uppercase tracking-[0.14em] text-white",
                    "transition-colors duration-200 hover:bg-[#1e293b]"
                  )}
                >
                  Request My Discovery Call →
                </button>

                <p className="mt-4 text-center font-sans text-[11px] leading-[1.7] text-apex-muted">
                  By submitting you confirm you are 18 or older. This form does
                  not constitute medical advice or a physician-patient
                  relationship. All treatment decisions are made by a licensed
                  physician following a formal clinical consultation. Compounded
                  medications are not FDA-approved.
                </p>
              </form>
            </>
          )}
          </div>
        </div>
      </div>
    </section>
  );
}

