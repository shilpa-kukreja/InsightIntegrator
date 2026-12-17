"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Compass,
  Wrench,
  Rocket,
  ArrowUpRight,
  Calendar,
  MessageCircle,
} from "lucide-react";

const PROCESS_STEPS = [
  {
    step: "01",
    icon: ClipboardCheck,
    title: "Free readiness check",
    description:
      "Fifteen to thirty minutes. We confirm your phase, your deadline, your current system and your ASP position.",
  },
  {
    step: "02",
    icon: Compass,
    title: "Solution and scope",
    description:
      "We recommend the right ERP and ASP setup, with a clear timeline and a fixed scope.",
  },
  {
    step: "03",
    icon: Wrench,
    title: "Integration and testing",
    description:
      "We build the ERP-to-ASP connection, map your tax data, and validate against the ASP with test invoices.",
  },
  {
    step: "04",
    icon: Rocket,
    title: "Go-live and support",
    description:
      "We train your team, switch you to live compliant invoicing, and stay on for support.",
  },
];

export default function HowItWorksSection({ onBookDemo }) {
  const handleDemoClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-gray-50 py-8 sm:py-12"
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 h-60 w-[40rem] -translate-x-1/2 rounded-full bg-[#4f2e80]/[0.04] blur-3xl"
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
            <span>How it works</span>
          </div>

          <h2
            id="how-it-works-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            From a free readiness check to{" "}
            <span className="text-[#4f2e80]">compliant invoicing</span>
          </h2>
        </motion.div>

        {/* 4-Step Horizontal Timeline (Desktop) / Connected Step Cards (Mobile) */}
        <div className="relative mt-12">
          {/* Desktop Connector Line Behind Step Badges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-8 left-8 hidden h-[2px] bg-gradient-to-r from-[#4f2e80]/30 via-[#4f2e80]/20 to-[#4f2e80]/10 lg:block"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {PROCESS_STEPS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.07 }}
                  className="group relative flex flex-col items-start"
                >
                  {/* Step Number Circle + Icon Pill */}
                  <div className="flex w-full items-center justify-between lg:w-auto">
                    <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#4f2e80]/25 bg-white text-sm font-extrabold text-[#4f2e80] shadow-xs ring-4 ring-white transition-all duration-300 group-hover:border-[#4f2e80] group-hover:bg-[#4f2e80] group-hover:text-white">
                      {item.step}
                    </div>

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#faf8fd] text-[#4f2e80] ring-1 ring-[#4f2e80]/12 lg:hidden">
                      <Icon size={17} />
                    </div>
                  </div>

                  {/* Step Title & Description */}
                  <h3 className="mt-4 text-base font-bold text-slate-900 transition-colors duration-200 group-hover:text-[#4f2e80] sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Readiness Callout Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="mt-12 rounded-2xl border border-[#4f2e80]/15 bg-gradient-to-r from-[#f5f0fc] via-[#faf8fd] to-[#efe9fa] p-6 shadow-md shadow-[#4f2e80]/[0.05] sm:p-7"
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            {/* Left Heading & Subtitle */}
            <div className="max-w-xl">
              <h3 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Get your ERP e-invoicing ready
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Book a free call. We will confirm your phase, look at your
                system, and give you an honest view of the work involved.
              </p>
            </div>

            {/* Right Action Buttons & Direct Contact */}
            <div className="flex flex-col items-stretch gap-2.5 sm:items-start lg:items-end">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#hero"
                  onClick={handleDemoClick}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#4f2e80] px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-[#4f2e80]/25 transition-all duration-200 hover:bg-[#3f2368] sm:text-sm"
                >
                  <Calendar size={15} />
                  <span>Book my free demo</span>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={12} />
                  </span>
                </a>

                <a
                  href="https://wa.me/971585600903?text=Hello%20Insight%20Integrators,%20I%20would%20like%20to%20book%20a%20free%20readiness%20call."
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
                  href="tel:+971585600903"
                  className="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-2 hover:text-[#4f2e80]"
                >
                  +971 58 560 0903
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