"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Compass, PlugZap } from "lucide-react";

const ASP_SCENARIOS = [
  {
    id: "already-have-asp",
    icon: CheckCircle2,
    tag: "01 · Integration",
    title: "Already have an ASP?",
    description: "We integrate your ERP with it.",
  },
  {
    id: "still-choosing",
    icon: Compass,
    tag: "02 · Advisory",
    title: "Still choosing one?",
    description:
      "We will shortlist providers that work well with your ERP and your budget.",
  },
  {
    id: "have-tech-team",
    icon: PlugZap,
    tag: "03 · Mapping",
    title: "Have a technical team?",
    description:
      "We handle the Peppol and PINT AE mapping and validation for you.",
  },
];

export default function AspPeppolSection() {
  return (
    <section
      id="asp-peppol"
      aria-labelledby="asp-peppol-heading"
      className="relative overflow-hidden bg-gray-50 py-8 sm:py-12"
    >
      {/* Subtle violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/2 h-56 w-[38rem] -translate-x-1/2 rounded-full bg-[#4f2e80]/[0.04] blur-3xl"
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
            <span>ASP &amp; Peppol</span>
          </div>

          <h2
            id="asp-peppol-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            We work with <span className="text-[#4f2e80]">your provider</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            UAE e-invoicing uses the Peppol network and a 5-corner model: you
            and your customer each connect through an accredited service
            provider, and the tax authority sits in the loop. You cannot send a
            compliant e-invoice straight from your ERP — it has to go through an
            ASP. Here is where we fit: we connect your ERP to your chosen
            accredited ASP.
          </p>
        </motion.div>

        {/* 3-Column Horizontal Cards (Compact Row on Mobile) */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {ASP_SCENARIOS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="group flex flex-row items-start gap-4 rounded-2xl border border-[#4f2e80]/15 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#4f2e80]/30 hover:shadow-lg hover:shadow-[#4f2e80]/[0.08] sm:flex-col sm:p-7"
              >
                {/* Top Row: Circular Violet Icon + Subtle Step Tag */}
                <div className="flex shrink-0 items-center justify-between gap-3 sm:w-full">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#4f2e80]/20 bg-gradient-to-br from-[#4f2e80]/15 via-[#8b6cc4]/15 to-white text-[#4f2e80] shadow-2xs transition-transform duration-300 group-hover:scale-105">
                    <Icon size={20} strokeWidth={2} />
                  </div>

                  <span className="hidden rounded-full bg-white/90 px-2.5 py-0.5 text-[11px] font-bold text-[#4f2e80] ring-1 ring-[#4f2e80]/15 sm:inline-flex">
                    {item.tag}
                  </span>
                </div>

                {/* Card Title & Description */}
                <div className="sm:mt-5">
                  <span className="mb-1 inline-block text-[10px] font-bold uppercase tracking-wider text-[#4f2e80] sm:hidden">
                    {item.tag}
                  </span>
                  <h3 className="text-base leading-snug font-bold text-slate-900 transition-colors duration-200 group-hover:text-[#4f2e80] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Italic Disclaimer Note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.16 }}
          className="mt-7 text-center text-xs italic text-slate-500 sm:text-sm"
        >
          Insight Integrators is an implementation and integration partner, not
          an accredited service provider.
        </motion.p>
      </div>
    </section>
  );
}