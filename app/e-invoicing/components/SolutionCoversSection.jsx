"use client";

import { motion } from "framer-motion";
import {
  Cable,
  FileCode2,
  Zap,
  Calculator,
  Archive,
  Workflow,
  Rocket,
  CheckCircle2,
} from "lucide-react";

const SOLUTION_FEATURES = [
  {
    id: "erp-asp-integration",
    icon: Cable,
    title: "ERP-to-ASP integration",
    description:
      "A tested connection between your ERP and your accredited ASP.",
  },
  {
    id: "uae-format",
    icon: FileCode2,
    title: "Correct UAE format",
    description:
      "Invoices generated in the required Peppol PINT AE structure.",
  },
  {
    id: "real-time-clearance",
    icon: Zap,
    title: "Real-time clearance",
    description:
      "Invoices validated and cleared through the ASP before they reach your customer.",
  },
  {
    id: "vat-tax-mapping",
    icon: Calculator,
    title: "VAT and tax mapping",
    description:
      "Your tax codes, TRN and invoice fields mapped to the required data model.",
  },
  {
    id: "compliant-archiving",
    icon: Archive,
    title: "Compliant archiving",
    description:
      "Cleared invoices stored as required for audit and record-keeping.",
  },
  {
    id: "no-change-selling",
    icon: Workflow,
    title: "No change to how you sell",
    description:
      "Your team keeps working in the same system; the compliance happens behind the scenes.",
  },
];

export default function SolutionCoversSection() {
  return (
    <section
      id="solutions"
      aria-labelledby="solution-covers-heading"
      className="relative overflow-hidden bg-gray-50 py-8 sm:py-12"
    >
      {/* Subtle decorative violet glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 h-72 w-72 rounded-full bg-[#4f2e80]/[0.05] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#4f2e80] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
            <span>What the solution covers</span>
          </div> */}

          <h2
            id="solution-covers-heading"
            className=" text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Everything needed to make your invoicing compliant,{" "}
            <span className="text-[#4f2e80]">end to end</span>
          </h2>
        </motion.div>

        {/* Responsive Feature Grid: 1 col (mobile), 2 cols (tablet), 3 cols (desktop) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {SOLUTION_FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
                className="group flex flex-row items-start gap-4 rounded-2xl border border-[#4f2e80]/12 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#4f2e80]/30 hover:shadow-lg hover:shadow-[#4f2e80]/[0.07] sm:flex-col sm:p-6"
              >
                {/* Icon Badge */}
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#4f2e80]/15 bg-[#4f2e80]/12 text-[#4f2e80] transition-transform duration-300 group-hover:scale-105 group-hover:bg-[#4f2e80] group-hover:text-white">
                  <Icon size={20} strokeWidth={2} />
                </div>

                {/* Title & Description */}
                <div>
                  <h3 className="text-base font-bold text-slate-900 transition-colors duration-200 group-hover:text-[#4f2e80] sm:text-lg">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Closing Testing & Go-Live Callout Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mt-8 flex flex-col items-start gap-4 rounded-2xl border border-[#4f2e80]/20 bg-gradient-to-r from-[#4f2e80] via-[#5c3694] to-[#4f2e80] p-5 text-white shadow-lg shadow-[#4f2e80]/20 sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white ring-1 ring-white/25">
              <Rocket size={20} />
            </div>
            <p className="text-sm leading-relaxed font-medium text-white/95 sm:text-[15px]">
              <strong className="font-bold text-white">
                Plus testing and go-live:
              </strong>{" "}
              your e invoicing consultant validates against the ASP, runs a pilot, and supports you through the switch.
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/25">
            <CheckCircle2 size={14} />
            End-to-End Handover
          </span>
        </motion.div>
      </div>
    </section>
  );
}