"use client";

import { motion } from "framer-motion";
import {
  BadgeCheck,
  Network,
  FileCode2,
  Blocks,
  Send,
  Wallet,
  ArrowUpRight,
} from "lucide-react";

const EVALUATION_CRITERIA = [
  {
    id: "accreditation",
    icon: BadgeCheck,
    title: "Accreditation Status",
    description: "Verified UAE-accredited ASP status",
  },
  {
    id: "peppol",
    icon: Network,
    title: "Peppol Connectivity",
    description: "Secure, reliable network access",
  },
  {
    id: "pint-ae",
    icon: FileCode2,
    title: "PINT-AE Support",
    description: "Full UAE XML format compliance",
  },
  {
    id: "erp-compatibility",
    icon: Blocks,
    title: "ERP Compatibility",
    description: "Fits Odoo, Dynamics 365 & NetSuite",
  },
  {
    id: "submission",
    icon: Send,
    title: "Invoice Submission",
    description: "Real-time validation & routing",
  },
  {
    id: "pricing",
    icon: Wallet,
    title: "Pricing",
    description: "Transparent volume & fee structure",
  },
];

export default function AspSelectionSection({ onBookDemo }) {
  const handleDemoClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="asp-selection"
      aria-labelledby="asp-selection-heading"
      className="relative overflow-hidden bg-[#faf8fd] py-8 sm:py-12"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-64 w-64 rounded-full bg-[#4f2e80]/[0.05] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading, Copy & CTA */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-white px-3 py-1 text-xs font-semibold text-[#4f2e80]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4f2e80]" />
              <span>ASP Selection Guide</span>
            </div>

            <h2
              id="asp-selection-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl lg:leading-[1.15]"
            >
              ASP Coordination and{" "}
              <span className="text-[#4f2e80]">Selection Support</span>
            </h2>

            <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Businesses should evaluate providers based on their accreditation
              status, Peppol connectivity, PINT-AE support, ERP compatibility,
              invoice submission capabilities and pricing. Insight Integrators
              helps businesses understand these requirements, compare available
              ASP options and coordinate the selection process before
              implementation.
            </p>

            <div className="mt-5">
              <a
                href="#book-demo"
                onClick={handleDemoClick}
                className="group inline-flex items-center gap-2 rounded-full bg-[#4f2e80] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#4f2e80]/20 transition hover:bg-[#3f2368] sm:text-sm"
              >
                <span>Compare ASP Options</span>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={12} />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Compact 2x3 Evaluation Criteria Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
            {EVALUATION_CRITERIA.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index * 0.04, 0.2),
                  }}
                  className="group flex items-start gap-3.5 rounded-xl border border-[#4f2e80]/12 bg-white p-4 shadow-2xs transition-all duration-200 hover:border-[#4f2e80]/30 hover:shadow-md hover:shadow-[#4f2e80]/[0.05]"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4f2e80]/10 text-[#4f2e80] transition-colors duration-200 group-hover:bg-[#4f2e80] group-hover:text-white">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-slate-900 sm:text-sm">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-snug text-slate-600 sm:text-xs">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}