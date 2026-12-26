"use client";

import { motion } from "framer-motion";
import { Minus } from "lucide-react";

const MANDATORY_ITEMS = [
  "All B2B Transactions (Between Registered VAT Taxpayers)",
  "B2G Transactions (Business-to-Government)",
  "Companies with turnover ≥ AED 50M — from January 2027",
  "Companies with turnover < AED 50M — from July 2027",
  "Credit Notes & Debit Notes for Taxable Transactions",
  "Self-billing (self-billing) for VAT registration",
];

const EXEMPT_ITEMS = [
  "Retail Sales to Individuals (B2C) — until further notice",
  "International passenger air transport and related services",
  "International air freight forwarding (24-month exemption)",
  "Financial services exempt from VAT or zero-rated",
  "Certain sovereign transactions by government entities",
];

export default function SystemScopeSection() {
  return (
    <section
      id="scope"
      aria-labelledby="system-scope-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">
            <span className="h-[2px] w-4 rounded-full bg-[#4f2e80]" />
            <span>System Scope</span>
          </div>

          <h2
            id="system-scope-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Which businesses are affected by{" "}
            <span className="text-[#4f2e80]">UAE e-invoicing</span>{" "}
            requirements?
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            The requirements apply to specified businesses and transactions under
            the UAE e-invoicing framework, subject to applicable exemptions and
            implementation dates.
          </p>
        </motion.div>

        {/* Two-Column Scope Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          {/* Left Card: Mandatory Enforcement */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-[28px] border border-[#4f2e80]/70 bg-white p-7 shadow-lg shadow-[#4f2e80]/[0.05] sm:p-9"
          >
            <span className="inline-flex items-center rounded-md bg-[#4f2e80]/10 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-[#4f2e80] uppercase">
              Mandatory Enforcement
            </span>

            <h3 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
              Subject to Mandatory Enforcement
            </h3>

            <ul className="mt-6 divide-y divide-slate-100">
              {MANDATORY_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 py-3.5 text-sm text-slate-600 first:pt-1 last:pb-1 sm:text-[15px]"
                >
                  <Minus
                    size={16}
                    strokeWidth={2.25}
                    className="mt-0.5 shrink-0 text-[#4f2e80]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Card: Exempt From Requirements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="rounded-[28px] border border-slate-200/70 bg-slate-50/90 p-7 sm:p-9"
          >
            <span className="inline-flex items-center rounded-md bg-slate-200/75 px-3 py-1 text-[11px] font-bold tracking-[0.12em] text-slate-500 uppercase">
              Exempt From Requirements
            </span>

            <h3 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
              Exceptions &amp; Exemptions
            </h3>

            <ul className="mt-6 divide-y divide-slate-200/70">
              {EXEMPT_ITEMS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 py-3.5 text-sm text-slate-600 first:pt-1 last:pb-1 sm:text-[15px]"
                >
                  <Minus
                    size={16}
                    strokeWidth={2.25}
                    className="mt-0.5 shrink-0 text-[#4f2e80]/70"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}