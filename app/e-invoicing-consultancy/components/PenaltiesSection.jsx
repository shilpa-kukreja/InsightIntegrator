"use client";

import { motion } from "framer-motion";

const PENALTY_CARDS = [
  {
    amount: "5,000 AED",
    suffix: "/month",
    title: "Non-compliance with deployment deadlines",
    description:
      "For failure to appoint an ASP within deadlines or delayed system deployment.",
  },
  {
    amount: "100–5,000 AED",
    suffix: "",
    title: "Late issuance of invoices",
    description:
      "For failure to issue an electronic invoice within the mandatory 14-day period.",
  },
];

export default function PenaltiesSection() {
  return (
    <section
      id="penalties"
      aria-labelledby="penalties-heading"
      className="relative overflow-hidden bg-black py-8 sm:py-12"
    >
      {/* Subtle Ambient Top Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[600px] -translate-x-1/2 rounded-full bg-[#4f2e80]/25 blur-[110px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.h2
          id="penalties-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-4xl"
        >
          Penalties for Violations
        </motion.h2>

        {/* Two-Column Penalty Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-10 lg:gap-6">
          {PENALTY_CARDS.map((card, idx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-7 backdrop-blur-sm transition hover:border-[#4f2e80]/50 sm:p-9"
            >
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight text-[#f03e3e] sm:text-4xl">
                  {card.amount}
                </span>
                {card.suffix && (
                  <span className="text-sm font-medium text-slate-400 sm:text-base">
                    {card.suffix}
                  </span>
                )}
              </div>

              <h3 className="mt-4 text-sm font-bold text-white sm:text-base">
                {card.title}
              </h3>

              <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}