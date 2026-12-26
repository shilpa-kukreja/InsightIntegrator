"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowUpRight, MessageCircle } from "lucide-react";

const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "What is an e-invoicing service provider in the UAE?",
    answer:
      "An e-invoicing service provider in the UAE offers digital solutions to generate, manage, and store invoices electronically. These services help businesses comply with UAE tax and reporting requirements.",
  },
  {
    id: "faq-2",
    question: "What are corporate e-invoicing solutions in the UAE?",
    answer:
      "Corporate e-invoicing solutions in the UAE automate invoice generation, validation, and reporting. They improve accuracy, reduce manual errors, and support regulatory compliance.",
  },
  {
    id: "faq-3",
    question: "What is included in e-invoicing implementation services in the UAE?",
    answer:
      "E-invoicing implementation services in the UAE include system setup, process design, and compliance alignment. They ensure businesses are ready for digital invoicing requirements.",
  },
  {
    id: "faq-4",
    question: "What are e-invoicing compliance solutions in the UAE?",
    answer:
      "E-invoicing compliance solutions ensure invoices meet UAE regulatory standards and formats. They help businesses avoid penalties and maintain accurate tax reporting.",
  },
  {
    id: "faq-5",
    question: "What do e-invoicing consultants in Dubai do?",
    answer:
      "E-invoicing consultants in Dubai provide advisory, setup, and integration support. They help businesses transition from manual to automated invoicing systems.",
  },
  {
    id: "faq-6",
    question: "What are e-invoicing automation services in Dubai?",
    answer:
      "We integrate your existing ERP directly with your selected ASP so invoice payloads map cleanly and validate without manual re-entry.",
  },
  {
    id: "faq-7",
    question: "What are e-invoicing integration services in Dubai?",
    answer:
      "E-invoicing integration services in Dubai connect invoicing systems with ERP or accounting software. This ensures seamless data flow and real-time reporting.",
  },
  {
    id: "faq-8",
    question: "What are the main UAE e-invoicing requirements for businesses?",
    answer:
      "E-invoicing integration services in Dubai connect invoicing systems with ERP or accounting software. This ensures seamless data flow and real-time reporting.",
  },
  {
    id: "faq-9",
    question: "How should businesses prepare for e invoicing UAE 2026?",
    answer:
      "The first step is to assess your current invoicing process and accounting software to determine whether upgrades or integrations are required. Businesses should also identify an appropriate Accredited Service Provider (ASP), review invoice data quality, complete integration testing, and train finance teams before the mandatory e-invoicing UAE 2026 implementation phase.",
  },
  {
    id: "faq-10",
    question: "What is an Accredited Service Provider and does my UAE business need one?",
    answer:
      "An Accredited Service Provider, or ASP, is an organisation approved by the UAE Ministry of Finance to connect businesses to the Peppol-based DCTCE network for e-invoicing. Every business in the scope of the e-invoicing UAE mandate must appoint an ASP before it can legally issue e-invoices. The ASP validates your XML invoices, transmits them to the buyer’s ASP, and reports tax data to the FTA’s Central Data Platform at Corner 5. Without an appointed ASP, your business cannot produce a valid e-invoice under UAE law.",
  },
  {
    id: "faq-11",
    question: "What is the required XML invoice format for e-invoicing UAE?",
    answer:
      "The e-invoicing UAE system requires invoices to be issued in the PINT-AE structured XML format. This is derived from the international Peppol Invoice standard and includes mandatory data fields such as supplier and buyer details, invoice amounts, VAT amounts, and transaction-level identifiers. Traditional PDF invoices do not qualify as valid e-invoices under the UAE framework, regardless of how they are delivered.",
  },
  {
    id: "faq-12",
    question: "What is the penalty for non-compliance with e-invoicing UAE?",
    answer:
      "The e-invoicing UAE regulations operate under the broader UAE VAT law and FTA enforcement framework. Failure to comply with mandatory e-invoicing obligations, including the failure to appoint an ASP by the required deadline or issue invoices in the correct XML format, may result in administrative penalties. Tax Gian advises clients to treat the implementation deadlines as firm compliance obligations rather than guidance, and to begin preparation early enough to avoid last-minute gaps.",
  },
  {
    id: "faq-13",
    question: "What does PEPPOL mean in the context of einvoicing UAE?",
    answer:
      "Peppol is the international framework for standardised electronic document exchange. The UAE Ministry of Finance selected the Peppol network as the infrastructure for its e-invoicing system, using the DCTCE model where invoices flow between ASPs rather than through a single central government platform. This aligns the UAE with global e-invoicing best practice, as used in Saudi Arabia, Singapore, Australia, and across Europe, and enables interoperability for businesses with cross-border operations.",
  },
  {
    id: "faq-14",
    question: "Is e-invoicing mandatory in the UAE?",
    answer:
      "Yes. The UAE Ministry of Finance is introducing mandatory e-invoicing in phases. Businesses should determine which implementation phase applies to them and begin preparing their systems, processes, and ASP integration well before the applicable compliance deadlines. For 2026 planning, treat e-invoicing UAE 2026 readiness as a board-level priority, not a last-quarter task.",
  },
];

export default function FaqSection({ onBookDemo }) {
  const [openId, setOpenId] = useState(null);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  const handleDemoClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
    >
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute top-14 left-1/2 h-52 w-[38rem] -translate-x-1/2 rounded-full bg-[#4f2e80]/[0.04] blur-3xl"
      /> */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Compact Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="mx-auto max-w-2xl text-center"
        >
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-[#faf8fd] px-3 py-1 text-xs font-semibold text-[#4f2e80]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#4f2e80]" />
            <span>FAQ · 14 Questions</span>
          </div> */}

          <h2
            id="faq-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:leading-[1.15]"
          >
            Common questions on{" "}
            <span className="text-[#4f2e80]">UAE e-invoicing</span>
          </h2>

          <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
            Quick answers on Peppol PINT AE, ASPs, ERP integration, timelines,
            and pricing.
          </p>
        </motion.div>

        {/* Compact 2-Column Grid for 14 FAQs */}
        <div className="mt-8 grid grid-cols-1 items-start gap-3 sm:mt-10 lg:grid-cols-2 lg:gap-3.5">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.28, delay: Math.min(index * 0.025, 0.25) }}
                className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                  isOpen
                    ? "border-[#4f2e80]/35 bg-[#faf8fd] shadow-sm shadow-[#4f2e80]/[0.06]"
                    : "border-[#4f2e80]/12 bg-white hover:border-[#4f2e80]/25"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left cursor-pointer sm:px-4.5 sm:py-3.5"
                >
                  <span
                    className={`text-xs font-bold leading-snug sm:text-sm ${
                      isOpen ? "text-[#4f2e80]" : "text-slate-900"
                    }`}
                  >
                    {item.question}
                  </span>

                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 ${
                      isOpen
                        ? "rotate-180 border-[#4f2e80] bg-[#4f2e80] text-white"
                        : "border-[#4f2e80]/15 bg-[#faf8fd] text-[#4f2e80]"
                    }`}
                  >
                    <ChevronDown size={14} strokeWidth={2.25} />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-[#4f2e80]/10 px-4 pt-2.5 pb-3.5 text-xs leading-relaxed text-slate-600 sm:px-4.5">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Compact Bottom CTA Bar */}
        <div className="mt-7 flex flex-col items-center justify-between gap-3 rounded-xl border border-[#4f2e80]/15 bg-[#faf8fd] px-4 py-3.5 text-center sm:flex-row sm:px-5 sm:text-left">
          <p className="text-xs font-semibold text-slate-800 sm:text-sm">
            Have a specific question about your ERP or rollout phase?
          </p>

          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
            <a
              href="#book-demo"
              onClick={handleDemoClick}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#4f2e80] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#3f2368]"
            >
              <span>Book Free Demo</span>
              <ArrowUpRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a
              href="https://wa.me/971526806400?text=Hello%2C%20I%27m%20interested%20in%20your%20UAE%20E-Invoicing.%20Please%20share%20your%20pricing%20plans%20and%20subscription%20details.%20With%20the%20compliance%20deadline%20approaching%2C%20I%27d%20appreciate%20a%20quick%20response."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#4f2e80]/20 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition hover:border-[#4f2e80] hover:text-[#4f2e80]"
            >
              <MessageCircle size={13} className="text-[#4f2e80]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}