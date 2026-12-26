"use client";

import { motion } from "framer-motion";

const TIMELINE_ITEMS = [
  {
    date: "July 2026",
    audience: "All companies",
    title: "Pilot launch — 1 July 2026",
    description:
      "Voluntary onboarding. An opportunity to test ERP integration before the mandatory phase.",
    status: "completed",
  },
  {
    date: "October 2026",
    audience: "Large businesses",
    title: "ASP selection — by 30 October 2026",
    description:
      "Companies with revenue of AED 50 million or more must appoint an accredited service provider.",
    status: "active",
  },
  {
    date: "January 2027",
    audience: "Large businesses",
    title: "Mandatory phase — 1 January 2027",
    description:
      "All B2B and B2G invoices issued by companies with revenue of AED 50 million or more must be in electronic format.",
    status: "upcoming",
  },
  {
    date: "March 2027",
    audience: "SMEs",
    title: "ASP selection for SMEs — by 31 March 2027",
    description:
      "Companies with revenue below AED 50 million must select a service provider.",
    status: "upcoming",
  },
  {
    date: "July 2027",
    audience: "All businesses",
    title: "Mandatory phase for all — 1 July 2027",
    description:
      "All UAE VAT-registered businesses must adopt mandatory e-invoicing, without exception.",
    status: "upcoming",
  },
];

export default function TransitionScheduleSection() {
  return (
    <section
      id="timeline"
      aria-labelledby="transition-schedule-heading"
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
            <span>Transition Schedule</span>
          </div>

          <h2
            id="transition-schedule-heading"
            className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            Phased Transition{" "}
            <span className="text-[#4f2e80]">2026–2027</span>
          </h2>
        </motion.div>

        {/* Vertical Timeline */}
        <div className="mt-10 sm:mt-14">
          {TIMELINE_ITEMS.map((item, idx) => {
            const isLast = idx === TIMELINE_ITEMS.length - 1;
            const isHighlightedLine = item.status === "completed";
            const isActive = item.status === "active";
            const isFilled =
              item.status === "completed" || item.status === "active";

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="relative grid grid-cols-[24px_1fr] gap-x-4 sm:grid-cols-[160px_32px_1fr] sm:gap-x-6 lg:grid-cols-[180px_40px_1fr]"
              >
                {/* Left Column: Date & Audience (Desktop) */}
                <div className="hidden pb-10 sm:block">
                  <p className="text-sm font-bold text-slate-900 sm:text-[15px]">
                    {item.date}
                  </p>
                  <p className="mt-1 text-xs text-slate-500 sm:text-[13px]">
                    {item.audience}
                  </p>
                </div>

                {/* Center Column: Dot & Vertical Connector Line */}
                <div className="relative flex flex-col items-center">
                  {/* Connector line running to the next dot */}
                  {!isLast && (
                    <span
                      aria-hidden="true"
                      className={`absolute top-4 bottom-0 w-[1.5px] ${
                        isHighlightedLine ? "bg-[#4f2e80]" : "bg-slate-200"
                      }`}
                    />
                  )}

                  {/* Timeline Dot */}
                  <span
                    className={`relative z-10 mt-1 flex h-3 w-3 shrink-0 items-center justify-center rounded-full ${
                      isFilled ? "bg-[#4f2e80]" : "bg-slate-200"
                    } ${isActive ? "ring-[6px] ring-[#4f2e80]/15" : ""}`}
                  />
                </div>

                {/* Right Column: Phase Details */}
                <div className={isLast ? "pb-2" : "pb-9 sm:pb-10"}>
                  {/* Date & Audience (Mobile only) */}
                  <div className="mb-1.5 flex flex-wrap items-center gap-2 sm:hidden">
                    <span className="text-xs font-bold text-[#4f2e80]">
                      {item.date}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500">
                      {item.audience}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                    {item.title}
                  </h3>
                  <p className="mt-1 max-w-2xl text-xs leading-relaxed text-slate-600 sm:text-[14px]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}