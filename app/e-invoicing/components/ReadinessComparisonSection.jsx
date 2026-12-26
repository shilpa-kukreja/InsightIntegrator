"use client";

import { motion } from "framer-motion";
import { X, Check, AlertTriangle, Sparkles } from "lucide-react";

const LATE_RISK_ITEMS = [
  "Non-compliance carries financial penalties once your phase is live",
  "Last-minute integration risks errors in your live billing",
  "Your ERP and your ASP have to talk to each other in exactly the right format",
  "A finance team learning a new invoicing flow in the week it becomes mandatory",
  "Implementation partners fully booked as every business reaches the same deadline",
];

const EARLY_READINESS_ITEMS = [
  "A tested, compliant connection between your ERP and your ASP",
  "A finance team that already knows the new flow before it matters",
  "Invoices generated in the required Peppol PINT AE structure, automatically",
  "Time to fix your tax codes, TRN and invoice data without a deadline overhead",
  "No scramble, and a cheaper, calmer switch",
];

export default function ReadinessComparisonSection() {
  return (
    <section
      id="readiness"
      aria-labelledby="readiness-heading"
      className="relative overflow-hidden bg-gray-50 py-8 sm:py-12"
    >
      {/* Subtle top/bottom section glow */}
      

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"> 
        {/* Centered Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-[#4f2e80]/[0.04] px-3.5 py-1 text-xs font-semibold text-[#4f2e80]">
            <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
            <span>Is your business ready?</span>
          </div> */}

          <h2
            id="readiness-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            E-invoicing is becoming{" "}
            <span className="text-[#4f2e80]">mandatory</span>, and a{" "}
            <span className="underline decoration-[#4f2e80]/30 decoration-2 underline-offset-4">
              PDF will not count
            </span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Every business will need to issue, send and clear invoices
            electronically through an accredited service provider. Waiting until
            the last quarter means rushed integration, a stretched finance team,
            and the risk of penalties once your phase goes live.
          </p>
        </motion.div>

        {/* Side-by-Side Comparison Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-7">
          {/* Left Card: Leaving it late */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-50/90 to-slate-100/70 p-6 shadow-xs sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-slate-500">
                  Leaving it late
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-semibold text-rose-700 ring-1 ring-rose-200/70">
                  <AlertTriangle size={12} />
                  High Risk
                </span>
              </div>  

              <h3 className="mt-2.5 text-xl font-bold text-slate-900 sm:text-2xl">
                What the last quarter looks like  
              </h3>

              <ul className="mt-6 space-y-3.5">
                {LATE_RISK_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-700"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100/90 text-rose-600">
                      <X size={13} strokeWidth={2.5} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Card: Starting now (Highlighted with Brand Violet) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="relative flex flex-col justify-between rounded-2xl border border-[#4f2e80]/25 bg-gradient-to-br from-[#faf8fd] via-[#f5f0fc] to-[#efe9fa] p-6 shadow-lg shadow-[#4f2e80]/[0.07] sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold tracking-wide text-[#4f2e80]">
                  Starting now
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#4f2e80] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-2xs">
                  <Sparkles size={11} />
                  Recommended
                </span>
              </div>

              <h3 className="mt-2.5 text-xl font-bold text-slate-900 sm:text-2xl">
                What being ready early looks like
              </h3>

              <ul className="mt-6 space-y-3.5">
                {EARLY_READINESS_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-800"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4f2e80]/12 text-[#4f2e80]">
                      <Check size={13} strokeWidth={2.75} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Bottom Summary Line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.18 }}
          className="mt-8 text-center text-xs font-medium text-slate-500 sm:text-sm"
        >
          The earlier you start your e invoicing compliance, the smoother and cheaper the switch.
        </motion.p>
      </div>
    </section>
  );
}