"use client";

import { motion } from "framer-motion";
import {
  Building2,
  CalendarClock,
  AlertCircle,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";

const DEADLINE_TIERS = [
  {
    id: "tier-50m-plus",
    badge: "Urgent · Phase 1",
    revenueLabel: "Annual Revenue ≥ AED 50 Million",
    urgent: true,
    aspDeadline: "30 October 2026",
    goLiveDate: "1 January 2027",
    summary:
      "Businesses with annual revenue of AED 50 million or more were required to appoint an Accredited Service Provider by 30 October 2026 and must implement the e-invoicing system by 1 January 2027. Businesses that have not completed their ASP appointment should review their current position and take the necessary steps towards implementation.",
  },
  {
    id: "tier-under-50m",
    badge: "Prepare Early · Phase 2",
    revenueLabel: "Annual Revenue < AED 50 Million",
    urgent: false,
    aspDeadline: "31 March 2027",
    goLiveDate: "1 July 2027",
    summary:
      "Businesses with annual revenue below AED 50 million must appoint an ASP by 31 March 2027 and implement the system by 1 July 2027. Starting preparations early gives these businesses sufficient time to review their accounting software, invoice data and integration requirements.",
  },
];

export default function WhoActsNowSection({ onBookDemo }) {
  const handleDemoClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="who-acts-now"
      aria-labelledby="who-acts-now-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
    >
      {/* Subtle violet ambient glow */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/2 h-56 w-[40rem] -translate-x-1/2 rounded-full bg-[#4f2e80]/[0.04] blur-3xl"
      /> */}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Compact Header & B2B/B2G Scope Overview */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-[#faf8fd] px-3 py-1 text-xs font-semibold text-[#4f2e80]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4f2e80]" />
            <span>Rollout Deadlines &amp; Scope</span>
          </div>

          <h2
            id="who-acts-now-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.15]"
          >
            Who Needs to <span className="text-[#4f2e80]">Act Now</span>
          </h2>

          <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
            Businesses that fall within the scope of the UAE e-invoicing system
            should assess their obligations based on the nature of their
            transactions and applicable regulatory requirements. The framework
            covers relevant business-to-business (B2B) and business-to-government
            (B2G) transactions, with specific scope, exclusions and
            implementation requirements applying under the UAE e-invoicing rules.
            Businesses should confirm how the requirements apply to their
            activities before selecting an ASP or beginning implementation.
          </p>
        </motion.div>

        {/* Compact 2-Column Revenue Deadline Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          {DEADLINE_TIERS.map((tier, index) => (
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.08 }}
              className={`flex flex-col justify-between rounded-2xl border p-5 shadow-xs sm:p-6 ${
                tier.urgent
                  ? "border-[#4f2e80]/35 bg-white shadow-[#4f2e80]/[0.06]"
                  : "border-[#4f2e80]/35 bg-white"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold ${
                      tier.urgent
                        ? "bg-[#4f2e80] text-white"
                        : "bg-[#4f2e80]/10 text-[#4f2e80]"
                    }`}
                  >
                    {tier.urgent ? (
                      <AlertCircle size={12} />
                    ) : (
                      <Building2 size={12} />
                    )}
                    <span>{tier.badge}</span>
                  </span>

                  <span className="text-xs font-extrabold text-slate-900">
                    {tier.revenueLabel}
                  </span>
                </div>

                {/* Compact Milestone Dates Strip */}
                <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[#4f2e80]/12 bg-white/90 p-3">
                  <div>
                    <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                      ASP Appointment
                    </p>
                    <p className="mt-0.5 inline-flex items-center gap-1 text-xs font-extrabold text-[#4f2e80] sm:text-sm">
                      <CalendarClock size={13} className="shrink-0" />
                      <span>{tier.aspDeadline}</span>
                    </p>
                  </div>

                  <div className="border-l border-slate-200 pl-2.5">
                    <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                      Go-Live Deadline
                    </p>
                    <p className="mt-0.5 text-xs font-extrabold text-slate-900 sm:text-sm">
                      {tier.goLiveDate}
                    </p>
                  </div>
                </div>

                <p className="mt-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {tier.summary}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compact Bottom CTA Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, delay: 0.12 }}
          className="mt-6 flex flex-col items-center justify-between gap-3 rounded-xl border border-[#4f2e80]/15 bg-[#faf8fd] px-4 py-3.5 text-center sm:flex-row sm:px-5 sm:text-left"
        >
          <p className="text-xs font-semibold text-slate-800 sm:text-sm">
            Contact Insight Integrators today to schedule your e-invoicing
            readiness assessment and begin the process without delay.
          </p>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center sm:shrink-0">
            <a
              href="#book-demo"
              onClick={handleDemoClick}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#4f2e80] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3f2368]"
            >
              <span>Book Readiness Check</span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="https://wa.me/971585600903?text=Hello%20Insight%20Integrators,%20I%20would%20like%20to%20schedule%20a%20UAE%20E-Invoicing%20readiness%20assessment."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#4f2e80]/20 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-[#4f2e80] hover:text-[#4f2e80]"
            >
              <MessageCircle size={13} className="text-[#4f2e80]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}