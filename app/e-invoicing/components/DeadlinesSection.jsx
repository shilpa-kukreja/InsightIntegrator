"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const DEADLINE_ROWS = [
  {
    id: "50m-plus",
    category: "Businesses with AED 50m+ revenue",
    categoryNote: "In-scope businesses",
    aspDeadline: "30 Oct 2026",
    aspNote: "ASP appointment deadline",
    implementDate: "1 Jan 2027",
    implementNote: "Mandatory implementation",
    highlightAsp: true,
  },
  {
    id: "below-50m",
    category: "Businesses below AED 50m revenue",
    categoryNote: "In-scope businesses",
    aspDeadline: "31 Mar 2027",
    aspNote: "ASP appointment deadline",
    implementDate: "1 Jul 2027",
    implementNote: "Mandatory implementation",
    highlightAsp: false,
  },
  {
    id: "government",
    category: "Government entities",
    categoryNote: "In-scope entities",
    aspDeadline: "31 Mar 2027",
    aspNote: "ASP appointment deadline",
    implementDate: "1 Oct 2027",
    implementNote: "Mandatory implementation",
    highlightAsp: false,
  },
];

export default function DeadlinesSection({ onBookDemo }) {
  const handleReadinessClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="deadlines"
      aria-labelledby="deadlines-heading"
      className="relative overflow-hidden bg-[#f8f9fb] py-14 sm:py-16 lg:py-20"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          <p className="text-xs font-bold tracking-wider text-[#4f2e80] uppercase">
            UAE E-Invoicing Deadlines
          </p>

          <h2
            id="deadlines-heading"
            className="mt-2.5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
          >
            When is the UAE e-invoicing{" "}
            <span className="text-[#4f2e80]">deadline?</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            The UAE is introducing e-Invoicing in phases. Your business&apos;s
            revenue and classification determine when you need to appoint an
            accredited service provider and implement the system.
          </p>
        </motion.div>

        {/* Responsive Deadline Table Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, delay: 0.06 }}
          className="mt-8 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm"
        >
          {/* Desktop Column Headers */}
          <div className="hidden grid-cols-12 gap-4 border-b border-slate-200/80 bg-slate-50/70 px-6 py-3.5 text-[11px] font-bold tracking-wider text-slate-500 uppercase sm:grid">
            <div className="col-span-5">Business Category</div>
            <div className="col-span-4">Appoint an ASP by</div>
            <div className="col-span-3">Implement by</div>
          </div>

          {/* Rows */}
          <div className="divide-y divide-slate-200/80">
            {DEADLINE_ROWS.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-1 gap-4 px-5 py-5 transition-colors duration-200 hover:bg-[#faf8fd] sm:grid-cols-12 sm:items-center sm:px-6 sm:py-5"
              >
                {/* Business Category */}
                <div className="sm:col-span-5">
                  <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                    {row.category}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {row.categoryNote}
                  </p>
                </div>

                {/* Appoint an ASP by */}
                <div className="grid grid-cols-2 gap-3 sm:col-span-7 sm:grid-cols-7 sm:items-center">
                  <div className="sm:col-span-4">
                    <span className="mb-1 block text-[10px] font-bold tracking-wide text-slate-400 uppercase sm:hidden">
                      Appoint an ASP by
                    </span>
                    <p
                      className={`text-sm font-extrabold sm:text-base ${
                        row.highlightAsp ? "text-[#4f2e80]" : "text-slate-900"
                      }`}
                    >
                      {row.aspDeadline}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
                      {row.aspNote}
                    </p>
                  </div>

                  {/* Implement by */}
                  <div className="sm:col-span-3">
                    <span className="mb-1 block text-[10px] font-bold tracking-wide text-slate-400 uppercase sm:hidden">
                      Implement by
                    </span>
                    <p className="text-sm font-extrabold text-slate-900 sm:text-base">
                      {row.implementDate}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-500 sm:text-xs">
                      {row.implementNote}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bottom Readiness Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#4f2e80]/20 bg-[#faf8fd] px-5 py-4 sm:flex-row sm:items-center sm:px-6 sm:py-5"
        >
          <div>
            <h3 className="text-sm font-extrabold text-[#4f2e80] underline decoration-[#4f2e80]/40 underline-offset-4 sm:text-base">
              Not Sure Which Deadline Applies To You?
            </h3>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Our team can help you review your position and identify the next
              onboarding steps.
            </p>
          </div>

          <a
            href="#book-demo"
            onClick={handleReadinessClick}
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#4f2e80] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3f2368]"
          >
            <span>Check my readiness</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}