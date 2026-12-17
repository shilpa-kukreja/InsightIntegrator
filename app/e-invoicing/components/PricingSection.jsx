"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const SETUP_FEATURES = [
  "Readiness check",
  "Tax number (TIN) confirmed",
  "Provider appointed on EmaraTax",
  "E-invoicing address activated",
  "Set up in Zoho Books Professional, TallyPrime, Wafeq, Xero or Odoo",
  "Supplier e-invoices and rejection alerts switched on",
  "Tested with you, then live",
];

const MANAGED_TIERS = [
  { id: "100", label: "100 e-invoices", price: "AED 1,199" },
  { id: "500", label: "500 e-invoices", price: "AED 5,499" },
  { id: "1000", label: "1,000 e-invoices", price: "AED 9,999" },
];

const MANAGED_LEFT_FEATURES = [
  "Sales e-invoices and credit notes sent for you",
  "Every supplier e-invoice checked",
  "Customer and supplier details kept up to date",
];

const MANAGED_RIGHT_FEATURES = [
  "Rejected e-invoices fixed and resent",
  "Suppliers chased for wrong or missing ones",
  "Status report every month",
];

export default function PricingSection({ onBookDemo }) {
  const [selectedTier, setSelectedTier] = useState("100");

  const activeTier =
    MANAGED_TIERS.find((t) => t.id === selectedTier) || MANAGED_TIERS[0];

  const handleActionClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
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
          <h2
            id="pricing-heading"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
          >
            How much does e-invoicing{" "}
            <span className="text-[#4f2e80]">setup cost?</span>
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Your provider has to be appointed by 31 March 2027 and you go live
            by 1 July 2027. We handle both. On an{" "}
            <a
              href="#book-demo"
              onClick={handleActionClick}
              className="font-semibold text-[#4f2e80] underline decoration-[#4f2e80]/40 underline-offset-4 transition hover:text-[#3f2368]"
            >
              accounting package
            </a>
            , from AED 479 a month? Setup is already included.
          </p>
        </motion.div>

        {/* 2-Column Pricing Cards */}
        <div className="mt-9 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Left Card: E-invoicing Setup */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7 lg:col-span-5"
          >
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                E-invoicing Setup
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                We do every step. You only sign off.
              </p>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  AED
                </span>
                <span className="text-4xl font-extrabold tracking-tight text-[#4f2e80] sm:text-[42px]">
                  1,000
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-500">
                one-time, per company + 5% VAT
              </p>

              <a
                href="#book-demo"
                onClick={handleActionClick}
                className="group mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-[#4f2e80] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3f2368]"
              >
                <span>Get me live</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>

              <ul className="mt-6 space-y-2.5">
                {SETUP_FEATURES.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs leading-snug text-slate-700 sm:text-[13px]"
                  >
                    <Check
                      size={15}
                      className="mt-0.5 shrink-0 text-[#4f2e80]"
                      strokeWidth={2.5}
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
              <strong className="font-bold text-slate-900">
                No e-invoicing software?
              </strong>{" "}
              Use our portal. 100 e-invoices a year are included, then AED 49
              for every extra 100.
            </div>
          </motion.div>

          {/* Right Card: Managed E-invoicing */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="flex flex-col justify-between rounded-2xl border border-[#4f2e80]/20 bg-white p-6 shadow-sm sm:p-7 lg:col-span-7"
          >
            <div>
              <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                Managed E-invoicing
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                Tell us what you sold. We send it and check what your suppliers
                send you.
              </p>

              {/* Volume Tier Selector Boxes */}
              <div
                role="radiogroup"
                aria-label="Managed e-invoicing volume tiers"
                className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3"
              >
                {MANAGED_TIERS.map((tier) => {
                  const isSelected = tier.id === selectedTier;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setSelectedTier(tier.id)}
                      className={`rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                        isSelected
                          ? "border-[#4f2e80] bg-[#faf8fd] ring-2 ring-[#4f2e80]/20"
                          : "border-slate-200 bg-white hover:border-[#4f2e80]/40"
                      }`}
                    >
                      <span className="block text-xs font-medium text-slate-500">
                        {tier.label}
                      </span>
                      <span
                        className={`mt-1 block text-lg font-extrabold sm:text-xl ${
                          isSelected ? "text-[#4f2e80]" : "text-slate-900"
                        }`}
                      >
                        {tier.price}
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mt-2.5 text-xs text-slate-500">
                prepaid, per company + 5% VAT
              </p>

              <a
                href="#book-demo"
                onClick={handleActionClick}
                className="group mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-[#4f2e80] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3f2368]"
              >
                <span>
                  Run it for me ({activeTier.label} — {activeTier.price})
                </span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </a>

              {/* 2-Column Feature Checklist */}
              <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                <ul className="space-y-2.5">
                  {MANAGED_LEFT_FEATURES.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs leading-snug text-slate-700 sm:text-[13px]"
                    >
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-[#4f2e80]"
                        strokeWidth={2.5}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <ul className="space-y-2.5">
                  {MANAGED_RIGHT_FEATURES.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs leading-snug text-slate-700 sm:text-[13px]"
                    >
                      <Check
                        size={15}
                        className="mt-0.5 shrink-0 text-[#4f2e80]"
                        strokeWidth={2.5}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-600">
              <strong className="font-bold text-slate-900">
                Have your own accountant?
              </strong>{" "}
              Keep them. We run your e-invoicing in your software or on our
              portal. Not live yet? Add Setup.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}