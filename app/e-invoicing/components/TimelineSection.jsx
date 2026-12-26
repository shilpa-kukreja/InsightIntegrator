"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CalendarClock,
  CheckCircle2,
  MessageCircle,
} from "lucide-react";

const TIMELINE_PHASES = [
  {
    id: "large-businesses",
    who: "Large Businesses (Revenue ≥ AED 50M)",
    aspBy: "ASP appointment deadline has passed — immediate action required",
    mandatoryFrom: "1 January 2027",
    badge: "Immediate Action",
    highlighted: true,
  },
  {
    id: "smes",
    who: "SMEs (Revenue < AED 50M)",
    aspBy: "31 March 2027",
    mandatoryFrom: "1 July 2027",
    badge: "Upcoming",
    highlighted: false,
  },
  {
    id: "government-entities",
    who: "Government Entities (B2G)",
    aspBy: "31 March 2027",
    mandatoryFrom: "1 October 2027",
    badge: null,
    highlighted: false,
  },
];

export default function TimelineSection({ onBookDemo }) {
  const handleReadinessClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="learning-centre"
      aria-labelledby="timeline-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
    >
      {/* Subtle ambient glow */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-0 h-72 w-72 rounded-full bg-[#4f2e80]/[0.05] blur-3xl"
      /> */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#4f2e80] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
            <span>The UAE e-invoicing timeline</span>
          </div> */}

          <h2
            id="timeline-heading"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            E-invoicing UAE: find your phase, then work back from{" "}
            <span className="text-[#4f2e80]">your go-live date</span>
          </h2>
        </motion.div>

        {/* Desktop & Tablet Structured Table */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mt-10 hidden overflow-hidden rounded-2xl border border-[#4f2e80]/15 bg-white shadow-lg shadow-[#4f2e80]/[0.05] md:block"
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#4f2e80]/12 bg-gradient-to-r from-[#f4effc] via-[#f8f5fc] to-[#f4effc]">
                <th className="px-6 py-4 text-xs font-bold tracking-wide text-slate-800 uppercase">
                  Who
                </th>
                <th className="px-6 py-4 text-xs font-bold tracking-wide text-slate-800 uppercase">
                  Appoint an ASP by
                </th>
                <th className="px-6 py-4 text-xs font-bold tracking-wide text-slate-800 uppercase">
                  Go-Live / Mandatory from
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4f2e80]/10">
              {TIMELINE_PHASES.map((phase) => (
                <tr
                  key={phase.id}
                  className={`transition-colors duration-200 ${
                    phase.highlighted
                      ? "bg-[#4f2e80]/[0.045] hover:bg-[#4f2e80]/[0.07]"
                      : "hover:bg-[#faf8fd]"
                  }`}
                >
                  <td className="px-6 py-4.5 text-sm font-bold text-slate-900">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span>{phase.who}</span>
                      {phase.badge && (
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                            phase.highlighted
                              ? "bg-[#4f2e80] text-white"
                              : "bg-[#4f2e80]/10 text-[#4f2e80]"
                          }`}
                        >
                          {phase.badge}
                        </span>
                      )}
                    </div>
                  </td>
                  <td
                    className={`px-6 py-4.5 text-sm ${
                      phase.highlighted
                        ? "font-bold text-[#4f2e80]"
                        : "font-medium text-slate-600"
                    }`}
                  >
                    {phase.aspBy}
                  </td>
                  <td
                    className={`px-6 py-4.5 text-sm ${
                      phase.highlighted
                        ? "font-bold text-slate-900"
                        : "font-medium text-slate-600"
                    }`}
                  >
                    {phase.mandatoryFrom}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Stacked Phase Cards */}
        <div className="mt-8 space-y-3.5 md:hidden">
          {TIMELINE_PHASES.map((phase, idx) => (
            <motion.div
              key={phase.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`rounded-2xl border p-4.5 shadow-2xs ${
                phase.highlighted
                  ? "border-[#4f2e80]/30 bg-gradient-to-br from-[#faf8fd] to-[#f2ecfb]"
                  : "border-[#4f2e80]/12 bg-white"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm leading-snug font-bold text-slate-900">
                  {phase.who}
                </p>
                {phase.badge && (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                      phase.highlighted
                        ? "bg-[#4f2e80] text-white"
                        : "bg-[#4f2e80]/10 text-[#4f2e80]"
                    }`}
                  >
                    {phase.badge}
                  </span>
                )}
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-2.5 rounded-xl bg-white/80 p-3 ring-1 ring-[#4f2e80]/10 sm:grid-cols-2">
                <div>
                  <span className="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    Appoint ASP by
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-[#4f2e80]">
                    {phase.aspBy}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                    Go-Live / Mandatory from
                  </span>
                  <span className="mt-0.5 block text-xs font-bold text-slate-800">
                    {phase.mandatoryFrom}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Supporting Note Below Table */}
        <p className="mt-5 max-w-3xl text-xs leading-relaxed text-slate-500 sm:text-sm">
          Whichever e-invoicing UAE phase you are in, the work is the same: pick
          your ASP, connect it to your ERP, test, and train your team. That takes
          weeks, not days.{" "}
          <strong className="font-semibold text-slate-800">
            Not sure which phase you are in?
          </strong>{" "}
          Ask for a free readiness check and we will confirm your phase and your
          dates.
        </p>

        {/* Bottom Readiness Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-8 rounded-2xl border border-[#4f2e80]/15 bg-gradient-to-r from-[#f5f0fc] via-[#faf8fd] to-[#efe9fa] p-6 shadow-md shadow-[#4f2e80]/[0.05] sm:p-5"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            {/* Left Prompt Copy */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4f2e80]">
                <CalendarClock size={14} />
                <span>Free 15-Minute Phase Check</span>
              </div>
              <h3 className="mt-1.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                Not sure which phase you are in?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                A free 15-minute e-invoicing UAE readiness check confirms your
                phase, your dates and what to do next.
              </p>
            </div>

            {/* Right CTA Buttons & Contact Links */}
            <div className="flex flex-col items-stretch gap-2.5 sm:items-start lg:items-end">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#book-demo"
                  onClick={handleReadinessClick}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#4f2e80] px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-[#4f2e80]/25 transition-all duration-200 hover:bg-[#3f2368] sm:text-sm"
                >
                  <CheckCircle2 size={16} className="text-white/90" />
                  <span>Get my readiness check</span>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={12} />
                  </span>
                </a>

                <a
                  href="https://wa.me/971526806400?text=Hello%2C%20I%27m%20interested%20in%20your%20UAE%20E-Invoicing.%20Please%20share%20your%20pricing%20plans%20and%20subscription%20details.%20With%20the%20compliance%20deadline%20approaching%2C%20I%27d%20appreciate%20a%20quick%20response."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#4f2e80]/20 bg-white px-5 py-3 text-xs font-semibold text-slate-800 shadow-2xs transition-all duration-200 hover:border-[#4f2e80] hover:text-[#4f2e80] sm:text-sm"
                >
                  <MessageCircle size={15} className="text-[#4f2e80]" />
                  <span>Chat on WhatsApp</span>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-[#4f2e80] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={12} />
                  </span>
                </a>
              </div>

              <p className="text-center text-[11px] text-slate-500 sm:text-left lg:text-right">
                or call{" "}
                <a
                  href="tel:+971526806400"
                  className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-[#4f2e80]"
                >
                  +971526806400
                </a>{" "}
                ·{" "}
                <a
                  href="mailto:info@insightintegrators.com"
                  className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-[#4f2e80]"
                >
                  info@insightintegrators.com
                </a>
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}