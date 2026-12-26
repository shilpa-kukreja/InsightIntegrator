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
    title: "Pre-implementation",
    description:
      "Readiness assessment, ASP selection and process redesign. We confirm your phase, your deadline and your current system, then recommend the right ERP and ASP setup.",
  },
  {
    step: "02",
    icon: Compass,
    title: "Implementation",
    description:
      "Data mapping, system integration, testing and go-live. We build the ERP-to-ASP connection, map your tax data, validate with test invoices and switch you live.",
  },
  {
    step: "03",
    icon: Wrench,
    title: "Post-implementation",
    description:
      "Training, controls review and ongoing monitoring. We train your team, review your controls and stay on for support.",
  },
  // {
  //   step: "04",
  //   icon: Rocket,
  //   title: "Go-live and support",
  //   description:
  //     "We train your team, switch you to live compliant invoicing, and stay on for support.",
  // },
];

export default function HowItWorksSection({ onBookDemo }) {
  const handleReadinessClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle ambient glow */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 h-60 w-[40rem] -translate-x-1/2 rounded-full bg-[#4f2e80]/[0.04] blur-3xl"
      /> */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-[#faf8fd] px-3.5 py-1 text-xs font-semibold text-[#4f2e80] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
            <span>How it works</span>
          </div> */}

          <h2
            id="how-it-works-heading"
            className=" text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            E invoicing in UAE: from a free readiness check to{" "}
            <span className="text-[#4f2e80]">compliant invoicing</span>
          </h2>
        </motion.div>

        {/* Timeline: Vertical Connected List (Mobile) -> 2x2 Grid (Tablet) -> 4-Col Horizontal (Desktop) */}
        <div className="relative mt-9 sm:mt-12">
          {/* Desktop Horizontal Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 right-8 left-8 hidden h-[2px] bg-gradient-to-r from-[#4f2e80]/30 via-[#4f2e80]/20 to-[#4f2e80]/10 lg:block"
          />

          {/* Mobile Vertical Connector Line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-5 bottom-8 left-5 w-[2px] bg-gradient-to-b from-[#4f2e80]/30 via-[#4f2e80]/15 to-transparent sm:hidden"
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {PROCESS_STEPS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.07 }}
                  className="group relative flex flex-row items-start gap-4 sm:flex-col sm:gap-0"
                >
                  {/* Step Number Circle + Tablet Icon */}
                  <div className="flex shrink-0 items-center justify-between sm:w-full lg:w-auto">
                    <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#4f2e80]/25 bg-white text-xs font-extrabold text-[#4f2e80] shadow-xs ring-4 ring-gray-50 transition-all duration-300 group-hover:border-[#4f2e80] group-hover:bg-[#4f2e80] group-hover:text-white sm:h-12 sm:w-12 sm:text-sm">
                      {item.step}
                    </div>

                    <div className="hidden h-9 w-9 items-center justify-center rounded-xl bg-[#faf8fd] text-[#4f2e80] ring-1 ring-[#4f2e80]/12 sm:flex lg:hidden">
                      <Icon size={17} />
                    </div>
                  </div>

                  {/* Step Title & Description */}
                  <div className="min-w-0 flex-1 pt-0.5 sm:pt-0">
                    <h3 className="text-sm font-bold text-slate-900 transition-colors duration-200 group-hover:text-[#4f2e80] sm:mt-4 sm:text-base lg:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:mt-1.5 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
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
          className="mt-10 rounded-2xl border border-[#4f2e80]/15 bg-gradient-to-r from-[#f5f0fc] via-[#faf8fd] to-[#efe9fa] p-5 shadow-md shadow-[#4f2e80]/[0.05] sm:mt-12 sm:p-7"
        >
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center lg:gap-6">
            {/* Left Heading & Subtitle */}
            <div className="max-w-xl text-center lg:text-left">
              <h3 className="text-lg font-extrabold text-slate-900 sm:text-2xl">
                Get your ERP e-invoicing ready
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Book a free call. We will confirm your e-invoicing in UAE phase,
                look at your system, and give you an honest view of the work
                involved.
              </p>
            </div>

            {/* Right Action Buttons & Direct Contact */}
            <div className="flex flex-col items-stretch gap-3 sm:items-center lg:items-end">
              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:items-center sm:gap-3">
                <a
                  href="#book-demo"
                  onClick={handleReadinessClick}
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4f2e80] px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-[#4f2e80]/25 transition-all duration-200 hover:bg-[#3f2368] sm:w-auto sm:text-sm"
                >
                  <Calendar size={15} className="shrink-0" />
                  <span>Book my free demo</span>
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={12} />
                  </span>
                </a>

                <a
                  href="https://wa.me/971526806400?text=Hello%2C%20I%27m%20interested%20in%20your%20UAE%20E-Invoicing.%20Please%20share%20your%20pricing%20plans%20and%20subscription%20details.%20With%20the%20compliance%20deadline%20approaching%2C%20I%27d%20appreciate%20a%20quick%20response."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#4f2e80]/20 bg-white px-5 py-3 text-xs font-semibold text-slate-800 shadow-2xs transition-all duration-200 hover:border-[#4f2e80] hover:text-[#4f2e80] sm:w-auto sm:text-sm"
                >
                  <MessageCircle
                    size={15}
                    className="shrink-0 text-[#4f2e80]"
                  />
                  <span>Chat on WhatsApp</span>
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#4f2e80] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={12} />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}