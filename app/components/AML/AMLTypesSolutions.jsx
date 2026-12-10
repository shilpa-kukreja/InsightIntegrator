"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight, Layers } from "lucide-react";

/* ---------- reusable WhatsApp icon ---------- */
const WhatsAppIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function AMLTypesSolutions() {
  const whatsappNumber = "971526806400";
  const whatsappMessage = encodeURIComponent("Hi I am looking for AML services");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const [openIndex, setOpenIndex] = useState(0);

  const solutions = [
    {
      title: "Preventive Controls (The First Line of Defence)",
      description:
        "Preventive controls focus on stopping money laundering before it reaches your business. In the UAE, this includes proper KYC and CDD to verify clients and UBOs, sanctions screening against EOCN and global lists, risk-based client classification, and regular staff training to identify red flags early, even before onboarding is completed.",
    },
    {
      title: "Detective Controls (The Continuous Watch)",
      description:
        "Detective controls monitor ongoing activity to identify risks that may bypass initial checks. UAE businesses are expected to track transactions for unusual patterns, conduct periodic reviews of high-risk clients, and perform internal AML audits. These measures ensure suspicious behaviour is identified promptly and compliance processes are consistently followed.",
    },
    {
      title: "Reporting Controls (The Regulatory Obligation)",
      description:
        "Reporting controls ensure regulatory authorities are informed once suspicious activity is identified. This includes timely filing of STRs or SARs through the goAML system, maintaining records for at least five years, and ensuring MLRO oversight. These actions support transparency, regulatory cooperation, and legal accountability under UAE AML laws.",
    },
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section
      id="aml-types"
      className="relative overflow-hidden bg-white py-10 sm:py-20"
    >
      {/* subtle background accents */}
      <div className="pointer-events-none absolute -top-24 right-0 w-72 h-72 rounded-full bg-[#4f2e80]/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-[#4a72ff]/[0.04] blur-3xl" />

      <div className="relative max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= Section Header ================= */}
        <div className="text-center mb-10 sm:mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4f2e80]/10 border border-[#4f2e80]/20 mb-4">
            <Layers className="w-3.5 h-3.5 text-[#4f2e80]" />
            <span className="text-[11px] sm:text-sm font-bold tracking-[0.18em] text-[#4f2e80] uppercase">
              AML Solutions
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight">
            Types of Anti Money Laundering Solutions in Dubai
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">

          {/* ================= Left — Image ================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative w-full max-w-lg mx-auto lg:max-w-md lg:mx-0 order-1"
          >
            {/* Outer gradient frame */}
            <div className="relative p-2.5 sm:p-3 bg-gradient-to-br from-[#4f2e80]/15 via-[#7b5aa6]/10 to-[#4a72ff]/15 rounded-[28px] sm:rounded-[32px]">
              {/* Inner white frame */}
              <div className="p-2 sm:p-3 bg-white rounded-[22px] sm:rounded-[24px] shadow-sm">
                <img
                  src="/aml/image.jpeg"
                  alt="Types of AML Solutions"
                  className="w-full h-auto object-cover rounded-[14px] sm:rounded-[16px]"
                />
              </div>

              {/* floating badge (mobile + desktop) */}
              <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 lg:left-6 lg:translate-x-0 z-10">
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-[#4f2e80]/15 shadow-md shadow-[#4f2e80]/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10.5px] sm:text-xs font-bold text-[#4f2e80] tracking-wide">
                    Complete AML Framework
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ================= Right — Accordion ================= */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full order-2"
          >
            <p className="text-[13.5px] sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
              Understanding the different types of AML solutions helps businesses implement
              comprehensive compliance frameworks that protect against money laundering risks.
            </p>

            <div className="space-y-3 sm:space-y-0 sm:border-t sm:border-gray-200">
              {solutions.map((item, index) => {
                const isOpen = openIndex === index;

                return (
                  <div
                    key={index}
                    className={`rounded-xl sm:rounded-none border sm:border-0 sm:border-b sm:border-gray-200 transition-colors duration-300 ${
                      isOpen
                        ? "border-[#4f2e80]/25 bg-[#4f2e80]/[0.03] sm:bg-transparent"
                        : "border-gray-100 bg-white hover:border-[#4f2e80]/15"
                    } sm:py-5`}
                  >
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full flex items-center justify-between gap-3 text-left focus:outline-none group px-4 sm:px-0 py-3.5 sm:py-0"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-start gap-3 flex-1 min-w-0">
                        {/* Number badge */}
                        <span
                          className={`flex-shrink-0 mt-0.5 text-[11px] sm:text-[13px] font-bold tabular-nums transition-colors duration-300 ${
                            isOpen ? "text-[#4f2e80]" : "text-gray-300 group-hover:text-[#4f2e80]/60"
                          }`}
                        >
                          0{index + 1}
                        </span>

                        {/* Title */}
                        <span
                          className={`text-[14px] sm:text-lg font-semibold leading-snug pr-2 transition-colors duration-300 ${
                            isOpen
                              ? "text-[#4f2e80]"
                              : "text-gray-900 group-hover:text-[#4f2e80]"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>

                      {/* Toggle icon */}
                      <div
                        className={`flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isOpen
                            ? "bg-[#4f2e80] text-white rotate-180"
                            : "bg-[#4f2e80]/10 text-[#4f2e80] group-hover:bg-[#4f2e80]/20"
                        }`}
                      >
                        {isOpen ? <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} /> : <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" strokeWidth={2.5} />}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-[12.5px] sm:text-[15px] text-gray-600 px-4 sm:px-0 sm:pr-8 pb-3.5 sm:pb-0 pt-0 sm:pt-4 leading-relaxed">
                            {item.description}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* ================= CTA Button ================= */}
            <div className="mt-8 sm:mt-10">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex w-full sm:w-auto sm:inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#4f2e80] to-[#7b5aa6] text-white font-semibold text-sm sm:text-base py-3.5 px-6 sm:px-8 rounded-xl sm:rounded-full shadow-[0_4px_14px_0_rgba(79,46,128,0.39)] hover:shadow-[0_6px_20px_rgba(79,46,128,0.5)] hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <WhatsAppIcon className="relative z-10 w-4 h-4" />
                <span className="relative z-10">Request the Service</span>
                <ArrowRight
                  size={16}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}