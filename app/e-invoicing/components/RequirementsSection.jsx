"use client";

import { motion } from "framer-motion";
import {
  FileCode2,
  Link2,
  Network,
  Zap,
  ReceiptText,
  Archive,
  AlertTriangle,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

const PREPARATION_REQUIREMENTS = [
  {
    id: "pint-ae-xml",
    icon: FileCode2,
    title: "PINT-AE XML Invoices",
    description:
      "Generate invoices in the prescribed PINT-AE XML invoice format.",
  },
  {
    id: "asp-connection",
    icon: Link2,
    title: "ASP Software Connection",
    description:
      "Connect your ERP or accounting software with an Accredited Service Provider (ASP).",
  },
  {
    id: "peppol-exchange",
    icon: Network,
    title: "Peppol Network Exchange",
    description: "Exchange invoices securely through the Peppol network.",
  },
  {
    id: "dctce-submission",
    icon: Zap,
    title: "Real-Time DCTCE Flow",
    description:
      "Support real-time invoice submission and validation under the DCTCE model.",
  },
  {
    id: "vat-mandatory-data",
    icon: ReceiptText,
    title: "Mandatory VAT Data",
    description:
      "Capture all mandatory invoice data required for VAT compliance.",
  },
  {
    id: "record-retention",
    icon: Archive,
    title: "Compliant Record Keeping",
    description:
      "Maintain proper electronic invoice records in line with UAE regulatory requirements.",
  },
];

export default function RequirementsSection({ onBookDemo }) {
  const handleDemoClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="requirements"
      aria-labelledby="requirements-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
    >
      {/* Subtle violet ambient glow */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-72 w-72 rounded-full bg-[#4f2e80]/[0.05] blur-3xl"
      /> */}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#4f2e80] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
            <span>Technical &amp; Compliance Readiness</span>
          </div>

          <h2
            id="requirements-heading"
            className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            UAE E-Invoicing Requirements{" "}
            <span className="text-[#4f2e80]">for Businesses</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            The UAE’s e-invoicing framework introduces both technical and
            compliance requirements that businesses should address well before the
            mandatory implementation dates. Whether your organisation uses an
            ERP system, cloud accounting software, or a customised invoicing
            platform, your existing processes must align with the Ministry of
            Finance’s e-invoicing framework.
          </p>
        </motion.div>

        {/* PDF / Basic E-Invoice Misconception Callout */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="mt-8 flex items-start gap-3.5 rounded-2xl border border-[#4f2e80]/15 bg-[#faf8fd] p-4 shadow-2xs sm:items-center sm:p-5"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4f2e80]/12 text-[#4f2e80]">
            <AlertTriangle size={19} />
          </div>
          <p className="text-xs leading-relaxed text-slate-700 sm:text-sm">
            Businesses should not assume that simply generating electronic or PDF
            invoices will satisfy the new regulations. Under the UAE framework,
            invoices must be created, validated, and exchanged in a structured
            format through an approved network to support secure and compliant
            tax reporting.
          </p>
        </motion.div>

        {/* 6 Core Preparation Capabilities Grid */}
        <div className="mt-9">
          <p className="text-xs font-bold tracking-wider text-[#4f2e80] uppercase sm:text-sm">
            To prepare for UAE e-invoicing, businesses should ensure they are
            able to:
          </p>

          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
            {PREPARATION_REQUIREMENTS.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.05, 0.25),
                  }}
                  className="group flex flex-row items-start gap-4 rounded-2xl border border-[#4f2e80]/12 bg-white p-5 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#4f2e80]/30 hover:shadow-lg hover:shadow-[#4f2e80]/[0.06] sm:flex-col sm:p-6"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#4f2e80]/10 text-[#4f2e80] transition-colors duration-200 group-hover:bg-[#4f2e80] group-hover:text-white">
                    <Icon size={19} />
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900 transition-colors duration-200 group-hover:text-[#4f2e80] sm:mt-3 sm:text-base">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom 2-Column Split: E-Invoicing & VAT Compliance + Early Readiness Advantage */}
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Left Card: VAT Compliance */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-2xl border border-[#4f2e80]/15 bg-white p-6 shadow-sm lg:col-span-7 sm:p-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#4f2e80]/8 px-3 py-1 text-[11px] font-bold text-[#4f2e80]">
              <span>Tax Alignment</span>
            </div>

            <h3 className="mt-3 text-lg font-extrabold text-slate-900 sm:text-xl">
              E-Invoicing and VAT Compliance
            </h3>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              UAE e-invoicing does not replace the existing VAT framework.
              Businesses still need to apply the correct VAT treatment to their
              transactions and maintain accurate invoice data. The e-invoicing
              system adds structured electronic reporting and exchange
              requirements to the invoicing process, making the accuracy of
              VAT-related invoice information even more important.
            </p>
          </motion.div>

          {/* Right Card: Early Preparation & Partner Support */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="flex flex-col justify-between rounded-2xl border border-[#4f2e80]/25 bg-gray-50 p-6 shadow-sm lg:col-span-5 sm:p-7"
          >
            <div>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4f2e80] text-white shadow-md shadow-[#4f2e80]/20">
                <ShieldCheck size={19} />
              </div>

              <h3 className="mt-4 text-lg font-extrabold text-slate-900 sm:text-xl">
                Prepare Early, Reduce Risk
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                Meeting these requirements early gives businesses sufficient time
                to complete testing, resolve integration issues, and train
                finance teams before the mandatory implementation deadlines.
                Working with an experienced e-invoicing service provider in the
                UAE also helps reduce implementation risks and ensures your
                solution is aligned with both technical and tax compliance
                requirements.
              </p>
            </div>

            <div className="mt-5 pt-2">
              <a
                href="#book-demo"
                onClick={handleDemoClick}
                className="group inline-flex items-center gap-2 rounded-full bg-[#4f2e80] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#4f2e80]/20 transition-all duration-200 hover:bg-[#3f2368] sm:text-sm"
              >
                <span>Check Your Readiness</span>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={12} />
                </span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}