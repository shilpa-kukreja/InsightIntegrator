"use client";

import { motion } from "framer-motion";
import {
  Users,
  Network,
  FileCheck2,
  RotateCcw,
  Repeat,
  ArrowUpRight,
} from "lucide-react";

const TRAINING_MODULES = [
  {
    id: "peppol-flow",
    icon: Network,
    title: "UAE Peppol E-Invoicing Flow",
    description:
      "How the UAE Peppol e-invoicing system works across finance and operations.",
  },
  {
    id: "pint-ae-accuracy",
    icon: FileCheck2,
    title: "PINT-AE XML Data Accuracy",
    description:
      "What PINT-AE XML invoices require in terms of complete, accurate invoice data.",
  },
  {
    id: "mls-rejections",
    icon: RotateCcw,
    title: "Handling MLS Rejections",
    description:
      "How to resolve and handle MLS rejection responses quickly and accurately.",
  },
  {
    id: "scalable-processes",
    icon: Repeat,
    title: "Sustaining Compliance at Scale",
    description:
      "What internal processes need to look like to keep compliance running smoothly.",
  },
];

export default function StaffTrainingSection({ onBookDemo }) {
  const handleDemoClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="staff-training"
      aria-labelledby="staff-training-heading"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-20 h-64 w-64 rounded-full bg-[#4f2e80]/[0.05] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Heading, Copy & Team Badges */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-[#faf8fd] px-3 py-1 text-xs font-semibold text-[#4f2e80]">
              <Users size={13} className="text-[#4f2e80]" />
              <span>Team Enablement</span>
            </div>

            <h2
              id="staff-training-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl lg:leading-[1.15]"
            >
              Staff Training and{" "}
              <span className="text-[#4f2e80]">Internal Capability Building</span>
            </h2>

            <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Your accounting, finance, and operations teams need to understand
              what the e-invoicing system requires of them. Insight Integrators
              delivers targeted training for finance teams and accounting staff,
              covering how the UAE Peppol e-invoicing system works, what PINT-AE
              XML invoices require in terms of data accuracy, how to handle MLS
              rejection responses, and what your internal processes need to look
              like to sustain compliance at scale.
            </p>

            {/* Target Teams Compact Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["Accounting", "Finance", "Operations"].map((team) => (
                <span
                  key={team}
                  className="rounded-full border border-[#4f2e80]/15 bg-[#faf8fd] px-3 py-1 text-[11px] font-semibold text-[#4f2e80]"
                >
                  {team} Teams
                </span>
              ))}
            </div>

            <div className="mt-5">
              <a
                href="#book-demo"
                onClick={handleDemoClick}
                className="group inline-flex items-center gap-2 rounded-full bg-[#4f2e80] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#4f2e80]/20 transition hover:bg-[#3f2368] sm:text-sm"
              >
                <span>Plan Team Training</span>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={12} />
                </span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Compact 2x2 Training Curriculum Cards */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
            {TRAINING_MODULES.map((mod, index) => {
              const Icon = mod.icon;
              return (
                <motion.div
                  key={mod.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.3,
                    delay: Math.min(index * 0.05, 0.2),
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-[#4f2e80]/12 bg-white p-4 shadow-2xs transition-all duration-200 hover:border-[#4f2e80]/30 hover:shadow-md hover:shadow-[#4f2e80]/[0.05] sm:p-5"
                >
                  <div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4f2e80]/10 text-[#4f2e80] transition-colors duration-200 group-hover:bg-[#4f2e80] group-hover:text-white">
                      <Icon size={17} />
                    </div>
                    <h3 className="mt-3 text-xs font-bold text-slate-900 sm:text-sm">
                      {mod.title}
                    </h3>
                    <p className="mt-1 text-[11px] leading-relaxed text-slate-600 sm:text-xs">
                      {mod.description}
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