"use client";

import { motion } from "framer-motion";
import { ListChecks, FileText, TrendingUp, ArrowRight } from "lucide-react";

const READINESS_STEPS = [
  {
    id: "verify",
    stepBadge: "01 / VERIFY",
    icon: ListChecks,
    title: "Review supplier data",
    description:
      "Check supplier business details, contact information and tax registration data where applicable.",
  },
  {
    id: "assess",
    stepBadge: "02 / ASSESS",
    icon: FileText,
    title: "Understand their readiness",
    description:
      "Identify how suppliers currently issue invoices and when they expect to adopt e-Invoicing.",
  },
  {
    id: "prepare",
    stepBadge: "03 / PREPARE",
    icon: TrendingUp,
    title: "Plan the transition",
    description:
      "Define how your team will receive, check and process invoices during the phased rollout.",
  },
];

export default function SupplierReadinessSection({ onBookDemo }) {
  const handleTalkClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="supplier-readiness"
      aria-labelledby="supplier-readiness-heading"
      className="relative overflow-hidden bg-[#f8f9fb] py-14 sm:py-16 lg:py-20"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Eyebrow + Headline (Left) & Phased Rollout Note (Right) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-8"
        >
          <div className="lg:col-span-7">
            <span className="inline-block rounded-xs bg-[#4f2e80] px-2 py-0.5 text-[11px] font-bold tracking-wider text-white uppercase">
              SUPPLIER READINESS
            </span>

            <h2
              id="supplier-readiness-heading"
              className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              Your suppliers are part of your{" "}
              <span className="text-[#4f2e80]">e-Invoicing journey.</span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              UAE e-Invoicing is being introduced in phases. Your customers and
              suppliers may have different implementation dates. Preparing your
              supplier information and internal processes early helps make the
              transition smoother.
            </p>
          </div>
        </motion.div>

        {/* Connected 3-Step Card Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="mt-9 grid grid-cols-1 divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {READINESS_STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.id}
                className="group flex flex-col justify-between p-6 transition-colors duration-200 hover:bg-[#faf8fd] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-block rounded-md bg-[#4f2e80]/10 px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-[#4f2e80] uppercase">
                      {step.stepBadge}
                    </span>

                    <Icon
                      size={18}
                      className="text-slate-400 transition-colors duration-200 group-hover:text-[#4f2e80]"
                    />
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-slate-900 sm:text-xl">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Bottom Prompt & CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="mt-7 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center"
        >
          <p className="text-xs text-slate-500 sm:text-sm">
            Need help preparing your invoicing process and supplier information
            for the transition?
          </p>

          <a
            href="#book-demo"
            onClick={handleTalkClick}
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#4f2e80] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3f2368]"
          >
            <span>Talk to our team</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}