"use client";

import { motion } from "framer-motion";
import { ShieldCheck, ArrowRight, ArrowLeft, ArrowDown, ArrowUp } from "lucide-react";

const FLOW_NODES = [
  {
    id: "seller",
    title: "Seller",
    subtitle: "Your company, ERP system",
    tone: "violetSoft",
  },
  {
    id: "seller-asp",
    title: "Seller's ASP",
    subtitle: "Accredited service provider",
    tone: "violetTint",
  },
  {
    id: "fta",
    title: "FTA",
    subtitle: "Real-time data",
    tone: "dark",
  },
  {
    id: "buyer-asp",
    title: "Buyer's ASP",
    subtitle: "Accredited service provider",
    tone: "violetTint",
  },
  {
    id: "buyer",
    title: "Buyer",
    subtitle: "Counterparty company",
    tone: "violetSoft",
  },
];

const FLOW_CONNECTORS = [
  { label: "XML / JSON", direction: "right" },
  { label: "Peppol network", direction: "right" },
  { label: "Peppol network", direction: "left" },
  { label: "XML / JSON", direction: "left" },
];

const COMPLIANCE_CARDS = [
  {
    label: "FORMAT",
    value: "XML or JSON only",
  },
  {
    label: "ISSUANCE DEADLINE",
    value: "Within 14 days of the transaction date",
  },
  {
    label: "STORAGE",
    value: "5 years, in the UAE only",
  },
  {
    label: "IN CASE OF FAILURE",
    value: "Notify the FTA within 2 days",
  },
];

function getNodeStyles(tone) {
  switch (tone) {
    case "dark":
      return {
        box: "border-[#1b102c] bg-[#1b102c] text-white shadow-lg shadow-[#1b102c]/20",
        icon: "text-white",
      };
    case "violetTint":
      return {
        box: "border-[#4f2e80]/25 bg-[#4f2e80]/10 text-[#4f2e80]",
        icon: "text-[#4f2e80]",
      };
    default:
      return {
        box: "border-[#4f2e80]/30 bg-white text-[#4f2e80]",
        icon: "text-[#4f2e80]",
      };
  }
}

export default function OperatingPrincipleSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="operating-principle-heading"
      className="relative overflow-hidden bg-gray-50 py-8 sm:py-12"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Eyebrow & Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-slate-400 uppercase">
            <span className="h-[2px] w-4 rounded-full bg-[#4f2e80]" />
            <span>Operating Principle</span>
          </div>

          <h2
            id="operating-principle-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            How Does <span className="text-[#4f2e80]">E-Invoicing</span> Work?
          </h2>

          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            <p>
              The UAE e-invoicing framework uses a decentralized model based on
              the Peppol network. Businesses generally exchange e-invoices
              through Accredited Service Providers (ASPs) in accordance with
              applicable UAE requirements.
            </p>
            <p>
              Insight Integrators provides independent e-invoicing compliance
              and end-to-end technical implementation support. Electronic invoice
              exchange is handled by Accredited Service Providers (ASPs) in
              accordance with applicable UAE requirements. Insight Integrators
              assists businesses with provider selection, system integration, and
              compliance readiness.
            </p>
          </div>
        </motion.div>

        {/* Decentralized Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mt-12 rounded-3xl border border-[#4f2e80]/10 bg-slate-50/70 px-4 py-10 sm:px-8 sm:py-12"
        >
          {/* Desktop horizontal flow / Mobile vertical flow */}
          <div className="flex flex-col items-stretch gap-0 lg:flex-row lg:items-start lg:justify-between lg:gap-2">
            {FLOW_NODES.map((node, idx) => {
              const styles = getNodeStyles(node.tone);
              const connector = FLOW_CONNECTORS[idx];

              return (
                <div
                  key={node.id}
                  className="flex flex-col items-stretch lg:flex-row lg:items-start lg:flex-1"
                >
                  {/* Node */}
                  <div className="flex items-center gap-4 lg:w-40 lg:flex-col lg:items-center lg:text-center">
                    <div
                      className={`grid h-14 w-14 shrink-0 place-items-center rounded-xl border ${styles.box}`}
                    >
                      <ShieldCheck
                        size={22}
                        strokeWidth={2}
                        className={styles.icon}
                      />
                    </div>
                    <div className="flex flex-col lg:items-center">
                      <p className="text-sm font-bold text-slate-900">
                        {node.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {node.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Connector (Desktop horizontal, Mobile vertical) */}
                  {connector && (
                    <>
                      {/* Mobile vertical connector */}
                      <div className="flex items-center gap-3 py-4 pl-4 lg:hidden">
                        <div className="flex flex-col items-center">
                          {connector.direction === "right" ? (
                            <ArrowDown
                              size={18}
                              strokeWidth={1.75}
                              className="text-slate-400"
                            />
                          ) : (
                            <ArrowUp
                              size={18}
                              strokeWidth={1.75}
                              className="text-slate-400"
                            />
                          )}
                          <span className="mt-1 whitespace-nowrap text-[10px] font-medium text-slate-400">
                            {connector.label}
                          </span>
                        </div>
                      </div>

                      {/* Desktop horizontal connector */}
                      <div className="hidden lg:flex lg:flex-col lg:items-center lg:justify-center lg:mt-4 lg:flex-1 lg:px-1">
                        <div className="flex items-center gap-1.5 text-slate-400">
                          {connector.direction === "right" ? (
                            <>
                              <span className="hidden h-[1.5px] w-10 bg-slate-300 xl:block" />
                              <ArrowRight size={16} strokeWidth={1.75} />
                            </>
                          ) : (
                            <>
                              <ArrowLeft size={16} strokeWidth={1.75} />
                              <span className="hidden h-[1.5px] w-10 bg-slate-300 xl:block" />
                            </>
                          )}
                        </div>
                        <span className="mt-1 whitespace-nowrap text-[10px] font-medium text-slate-400">
                          {connector.label}
                        </span>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Bottom 4 Compliance Cards */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {COMPLIANCE_CARDS.map((card, i) => (
            <motion.div
              key={card.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs transition hover:border-[#4f2e80]/30"
            >
              <p className="text-[11px] font-bold tracking-[0.12em] text-[#4f2e80] uppercase">
                {card.label}
              </p>
              <p className="mt-2.5 text-base font-bold leading-snug text-slate-900 sm:text-[17px]">
                {card.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}