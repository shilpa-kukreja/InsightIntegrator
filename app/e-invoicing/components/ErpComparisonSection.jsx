"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Calendar,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const ERP_COLUMNS = [
  {
    id: "odoo",
    name: "Odoo",
    badge: "Fastest Rollout",
    highlighted: true,
    rows: {
      bestFor: "SMEs and growing businesses",
      eInvoicing: "Compliant e-invoicing via your ASP",
      alsoGreatIf: "You want an affordable, fast move",
    },
  },
  {
    id: "dynamics-365",
    name: "Microsoft Dynamics 365",
    badge: null,
    highlighted: false,
    rows: {
      bestFor: "Mid-size to large enterprises",
      eInvoicing: "Business Central & Finance, via your ASP",
      alsoGreatIf: "You run Microsoft across the business",
    },
  },
  {
    id: "netsuite",
    name: "Oracle NetSuite",
    badge: null,
    highlighted: false,
    rows: {
      bestFor: "Multi-entity and global groups",
      eInvoicing: "Cloud ERP e-invoicing, via your ASP",
      alsoGreatIf: "You need deep, multi-currency finance",
    },
  },
];

const ROW_LABELS = [
  { key: "bestFor", label: "Best for" },
  { key: "eInvoicing", label: "E-invoicing" },
  { key: "alsoGreatIf", label: "Also great if" },
];

export default function ErpComparisonSection({ onBookDemo }) {
  const handleDemoClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="industries"
      aria-labelledby="erp-comparison-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
    >
      {/* Subtle violet ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 right-0 h-72 w-72 rounded-full bg-[#4f2e80]/[0.05] blur-3xl"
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
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#4f2e80] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
            <span>Your ERP, made compliant</span>
          </div>

          <h2
            id="erp-comparison-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Pick yours, or ask us{" "}
            <span className="text-[#4f2e80]">which fits best</span>
          </h2>
        </motion.div>

        {/* Desktop & Tablet Matrix Table */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, delay: 0.06 }}
          className="mt-10 hidden overflow-hidden rounded-2xl border border-[#4f2e80]/15 bg-white shadow-lg shadow-[#4f2e80]/[0.05] md:block"
        >
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-[#4f2e80]/12 bg-gradient-to-r from-[#f4effc] via-[#f8f5fc] to-[#f4effc]">
                <th className="w-40 px-6 py-4 text-xs font-bold tracking-wide text-slate-500 uppercase" />
                {ERP_COLUMNS.map((erp) => (
                  <th
                    key={erp.id}
                    className={`px-6 py-4 text-sm font-extrabold text-slate-900 ${
                      erp.highlighted ? "bg-[#4f2e80]/[0.05]" : ""
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span>{erp.name}</span>
                      {erp.badge && (
                        <span className="rounded-full bg-[#4f2e80] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                          {erp.badge}
                        </span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#4f2e80]/10">
              {ROW_LABELS.map((row) => (
                <tr
                  key={row.key}
                  className="transition-colors duration-200 hover:bg-[#faf8fd]"
                >
                  <td className="px-6 py-4.5 text-sm font-bold text-slate-900">
                    {row.label}
                  </td>
                  {ERP_COLUMNS.map((erp) => (
                    <td
                      key={`${row.key}-${erp.id}`}
                      className={`px-6 py-4.5 text-sm leading-relaxed text-slate-600 ${
                        erp.highlighted
                          ? "bg-[#4f2e80]/[0.025] font-medium text-slate-800"
                          : ""
                      }`}
                    >
                      {erp.rows[row.key]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Stacked ERP Cards */}
        <div className="mt-8 space-y-4 md:hidden">
          {ERP_COLUMNS.map((erp, index) => (
            <motion.div
              key={erp.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: index * 0.06 }}
              className={`rounded-2xl border p-5 shadow-2xs ${
                erp.highlighted
                  ? "border-[#4f2e80]/30 bg-gradient-to-br from-[#faf8fd] to-[#f2ecfb]"
                  : "border-[#4f2e80]/12 bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#4f2e80]/10 pb-3">
                <h3 className="text-base font-extrabold text-slate-900">
                  {erp.name}
                </h3>
                {erp.badge && (
                  <span className="rounded-full bg-[#4f2e80] px-2.5 py-0.5 text-[10px] font-semibold text-white">
                    {erp.badge}
                  </span>
                )}
              </div>

              <dl className="mt-3.5 space-y-2.5">
                {ROW_LABELS.map((row) => (
                  <div
                    key={row.key}
                    className="flex flex-col gap-0.5 rounded-xl bg-white/80 p-3 ring-1 ring-[#4f2e80]/10"
                  >
                    <dt className="text-[10px] font-bold tracking-wider text-[#4f2e80] uppercase">
                      {row.label}
                    </dt>
                    <dd className="text-xs leading-relaxed font-medium text-slate-700">
                      {erp.rows[row.key]}
                    </dd>
                  </div>
                ))}
              </dl>
            </motion.div>
          ))}
        </div>

        {/* Supporting Note Below Table */}
        <p className="mt-5 max-w-2xl text-xs italic leading-relaxed text-slate-500 sm:text-sm">
          On an older or basic system? We will move you to the platform that
          fits, ready for e-invoicing from day one.
        </p>

        {/* Dark Deep-Violet Conversion Banner */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="mt-8 relative overflow-hidden rounded-2xl border border-[#4f2e80]/30 bg-gradient-to-r from-[#180d29] via-[#261342] to-[#381c61] p-6 text-white shadow-xl shadow-[#4f2e80]/20 sm:p-8"
        >
          {/* Subtle accent glow inside dark banner */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#8b6cc4]/20 blur-2xl"
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            {/* Left Urgency Headline & Subtitle */}
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-purple-200 uppercase">
                <Sparkles size={13} />
                <span>Start Early, Stay Ahead</span>
              </div>
              <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl lg:text-[26px]">
                Your deadline is fixed. Your start date is not.
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-purple-100/85 sm:text-sm">
                Book a free demo and see compliant e-invoicing running in your
                own ERP.
              </p>
            </div>

            {/* Right Action Buttons & Direct Contact */}
            <div className="flex flex-col items-stretch gap-2.5 sm:items-start lg:items-end">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#hero"
                  onClick={handleDemoClick}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#4f2e80] px-5 py-3 text-xs font-semibold text-white ring-1 ring-white/25 shadow-lg shadow-black/20 transition-all duration-200 hover:bg-[#623ba0] sm:text-sm"
                >
                  <Calendar size={15} />
                  <span>Book my free demo</span>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={12} />
                  </span>
                </a>

                <a
                  href="https://wa.me/971585600903?text=Hello%20Insight%20Integrators,%20I%20would%20like%20to%20book%20a%20free%20ERP%20e-invoicing%20demo."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 text-xs font-semibold text-white transition-all duration-200 hover:border-white/40 hover:bg-white/[0.12] sm:text-sm"
                >
                  <MessageCircle size={15} className="text-purple-200" />
                  <span>Chat on WhatsApp</span>
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight size={12} />
                  </span>
                </a>
              </div>

              <p className="text-center text-[11px] text-purple-200/75 sm:text-left lg:text-right">
                or call{" "}
                <a
                  href="tel:+971585600903"
                  className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-purple-200"
                >
                  +971 58 560 0903
                </a>{" "}
                ·{" "}
                <a
                  href="mailto:info@insightintegrators.com"
                  className="font-semibold text-white underline decoration-white/30 underline-offset-2 hover:text-purple-200"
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