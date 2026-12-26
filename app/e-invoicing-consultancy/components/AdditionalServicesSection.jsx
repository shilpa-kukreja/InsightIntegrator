"use client";

import { motion } from "framer-motion";
import { Calculator, Monitor, ArrowRight } from "lucide-react";

const CARDS = [
  {
    id: "tax-support",
    theme: "dark",
    eyebrow: "TAX & COMPLIANCE",
    title: "Tax Support",
    icon: Calculator,
    items: [
      "Corporate Tax & VAT Registration Support",
      "Preparation and Filing of Tax Returns",
      "Transfer Pricing & Benchmarking",
      "Preparation for Tax Audits",
      "TRC and International Agreements",
    ],
  },
  {
    id: "accounting-audit",
    theme: "light",
    eyebrow: "ACCOUNTING",
    title: "Accounting & Audit Services",
    icon: Monitor,
    items: [
      "Accounting & Financial Reporting",
      "Restoration of Accounting Records",
      "Payroll Processing & WPS Compliance",
      "Free Consultation",
      "Audit Support",
    ],
  },
];

export default function AdditionalServicesSection() {
  const scrollToForm = () => {
    const target =
      document.getElementById("hero-form") ||
      document.getElementById("book-demo");

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      const firstInput = target.querySelector("input, textarea, select");
      if (firstInput instanceof HTMLElement) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    }
  };

  return (
    <section
      id="solutions"
      aria-labelledby="additional-services-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">
            <span className="h-[2px] w-4 rounded-full bg-[#4f2e80]" />
            <span>All-In-One Solution</span>
          </div>

          <h2
            id="additional-services-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            We Also <span className="text-[#4f2e80]">Provide</span>
          </h2>
        </motion.div>

        {/* Two-Column Contrast Cards */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:mt-12 lg:grid-cols-2 lg:gap-8">
          {CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isDark = card.theme === "dark";

            return (
              <motion.div
                key={card.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`flex flex-col rounded-[28px] p-8 sm:p-10 ${
                  isDark
                    ? "bg-[#0a0a0c] text-white shadow-xl shadow-black/15"
                    : "border border-slate-200/70 bg-slate-50/90 text-slate-900"
                }`}
              >
                {/* Top Row: Eyebrow & Icon Badge */}
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`text-[11px] font-bold tracking-[0.14em] uppercase ${
                      isDark ? "text-slate-400" : "text-[#4f2e80]"
                    }`}
                  >
                    {card.eyebrow}
                  </span>

                  <div
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${
                      isDark
                        ? "border-white/15 bg-white/5 text-slate-200"
                        : "border-[#4f2e80]/35 bg-white text-[#4f2e80]"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.85} />
                  </div>
                </div>

                {/* Title */}
                <h3
                  className={`mt-4 text-2xl font-bold tracking-tight sm:text-[26px] ${
                    isDark ? "text-white" : "text-slate-900"
                  }`}
                >
                  {card.title}
                </h3>

                {/* Service List */}
                <ul className="mt-6 space-y-3.5">
                  {card.items.map((item) => (
                    <li
                      key={item}
                      className={`flex items-center gap-3 text-sm sm:text-[15px] ${
                        isDark ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      <ArrowRight
                        size={15}
                        strokeWidth={2.2}
                        className={`shrink-0 ${
                          isDark ? "text-[#9f7aea]" : "text-[#4f2e80]"
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More CTA */}
                <div className="mt-8 pt-1">
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className={`group inline-flex items-center gap-2 text-sm font-semibold transition cursor-pointer ${
                      isDark
                        ? "text-white hover:text-[#b794f4]"
                        : "text-[#4f2e80] hover:text-[#3b2163]"
                    }`}
                  >
                    <span>Learn more</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={2.25}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}