"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Layers, Eye, ArrowUpRight } from "lucide-react";

const WHAT_WE_DO_CARDS = [
  {
    id: "existing-erp",
    step: "01",
    icon: CheckCircle2,
    tag: "Direct Integration",
    title: "Already on Odoo, Dynamics 365 or NetSuite?",
    description:
      "We add compliant e-invoicing to the system you already run.",
    href: "#book-demo",
  },
  {
    id: "legacy-software",
    step: "02",
    icon: Layers,
    tag: "Upgrade & Connect",
    title: "On older or basic software?",
    description:
      "Tally, QuickBooks, Zoho or spreadsheets — we move you to a modern ERP that is e-invoicing ready.",
    href: "#book-demo",
  },
  {
    id: "not-sure",
    step: "03",
    icon: Eye,
    tag: "Guided Assessment",
    title: "Not sure what you need?",
    description:
      "Start with a free readiness check and we will map it out with you.",
    href: "#book-demo",
  },
];

export default function WhatWeDoSection() {
  return (
    <section
      id="solutions"
      aria-labelledby="what-we-do-heading"
      className="relative overflow-hidden bg-gray-50 py-8 sm:py-12"
    >
      {/* Subtle top-left brand glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-0 h-72 w-72 rounded-full bg-[#4f2e80]/[0.04] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-[#faf8fd] px-3.5 py-1 text-xs font-semibold text-[#4f2e80] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
            <span>What we do</span>
          </div>

          <h2
            id="what-we-do-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            We connect your <span className="text-[#4f2e80]">ERP</span> to your{" "}
            <span className="text-[#4f2e80]">ASP</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            <strong className="font-semibold text-slate-900">
              Insight Integrators
            </strong>{" "}
            makes your existing accounting or ERP system e-invoicing compliant.
            We build and configure the connection between your ERP and your
            accredited service provider, so invoices are created, validated,
            cleared and archived in the correct UAE format — automatically,
            inside the system your team already uses. You keep, or choose, your
            ASP; we make your ERP speak to it correctly.
          </p>
        </motion.div>

        {/* 3-Column Scenario Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:gap-6 md:grid-cols-3">
          {WHAT_WE_DO_CARDS.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={card.id}
                href={card.href}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#4f2e80]/15 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#4f2e80]/35 hover:shadow-lg hover:shadow-[#4f2e80]/[0.08] sm:p-7"
              >
                <div>
                  {/* Top Row: Circular Violet Icon + Step Pill */}
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#4f2e80]/20 bg-gradient-to-br from-[#4f2e80]/15 via-[#8b6cc4]/15 to-white text-[#4f2e80] shadow-2xs transition-transform duration-300 group-hover:scale-105">
                      <Icon size={20} strokeWidth={2} />
                    </div>

                    <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-[#4f2e80] ring-1 ring-[#4f2e80]/15">
                      {card.step} · {card.tag}
                    </span>
                  </div>

                  {/* Card Heading & Copy */}
                  <h3 className="mt-5 text-lg leading-snug font-bold text-slate-900 transition-colors duration-200 group-hover:text-[#4f2e80] sm:text-xl">
                    {card.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {card.description}
                  </p>
                </div>

                {/* Subtle Interactive Footer Cue */}
                {/* <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#4f2e80]">
                  <span>Explore path</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div> */}
              </motion.a>
            );
          })}
        </div>
      </div>
    </section>
  );
}