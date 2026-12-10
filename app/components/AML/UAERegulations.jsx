"use client";

import { Scale, ListChecks, FileText, BookOpen, ShieldCheck, Gavel } from "lucide-react";
import { motion } from "framer-motion";

export default function UAERegulations() {
  const regulations = [
    {
      title: "Federal Decree-Law No. 10 of 2025",
      description:
        "The foundational legislation on Anti-Money Laundering (AML) and Combating the Financing of Terrorism (CFT) is applicable to all financial institutions and DNFBPs operating in the UAE.",
      icon: <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Cabinet Decision No. 74 of 2020",
      description:
        "Focuses on implementing UN Security Council Resolutions relating to the combating of terrorism financing and proliferation of weapons, and managing local terrorism lists.",
      icon: <ListChecks className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Cabinet Resolution No. 134 of 2025",
      description:
        "Issued to implement the provisions of Decree Law No. 20 of 2018, this decision outlines detailed AML compliance obligations for DNFBPs, including risk assessments, policies, and reporting.",
      icon: <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Guidelines for DNFBPs",
      description:
        "Sector-specific AML/CFT/CPF guidance issued by the Ministry of Economy helps DNFBPs understand how to apply legal requirements based on their operational risks and activities.",
      icon: <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
  ];

  return (
    <section
      id="uae-regulations"
      className="relative overflow-hidden bg-gradient-to-b from-gray-50/70 to-white py-10 sm:py-20"
    >
      {/* subtle background accents */}
      <div className="pointer-events-none absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#4f2e80]/[0.05] blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-72 h-72 rounded-full bg-[#4a72ff]/[0.05] blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= Section Header ================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4f2e80]/10 border border-[#4f2e80]/20 mb-4">
            <Gavel className="w-3.5 h-3.5 text-[#4f2e80]" />
            <span className="text-[11px] sm:text-sm font-bold tracking-[0.18em] text-[#4f2e80] uppercase">
              UAE Regulations
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-5 leading-tight">
            Key Anti Money Laundering Regulations{" "}
            <br className="hidden md:block" />
            in the UAE
          </h2>

          <p className="text-sm sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto px-2">
            A quick overview of the core UAE AML/CFT/CPF legal instruments and guidance affecting
            Financial Institutions and DNFBPs.
          </p>
        </div>

        {/* ================= Regulation Cards ================= */}
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 max-w-5xl mx-auto">
          {regulations.map((reg, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative bg-white rounded-xl sm:rounded-2xl p-5 sm:p-8 lg:p-10 border border-gray-100 shadow-[0_2px_15px_-3px_rgba(79,46,128,0.08)] hover:shadow-lg hover:border-[#4f2e80]/25 hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* top accent on hover */}
              <div className="absolute top-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#4f2e80] to-[#7b5aa6] group-hover:w-full transition-all duration-500" />

              {/* Number badge */}
              <span className="absolute top-4 right-4 text-[10px] sm:text-[11px] font-bold tabular-nums text-gray-300 group-hover:text-[#4f2e80]/60 transition-colors duration-300">
                0{index + 1}
              </span>

              {/* Icon + Title */}
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-5">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#4f2e80]/12 to-[#7b5aa6]/12 border border-[#4f2e80]/15 flex items-center justify-center flex-shrink-0 group-hover:from-[#4f2e80]/18 group-hover:to-[#7b5aa6]/18 transition-colors duration-300">
                  {reg.icon}
                </div>
                <h3 className="text-[14px] sm:text-[18px] lg:text-[19px] font-bold text-gray-900 leading-snug pt-1 pr-6">
                  {reg.title}
                </h3>
              </div>

              {/* Divider */}
              <div className="h-px w-full bg-gradient-to-r from-[#4f2e80]/25 via-[#4f2e80]/5 to-transparent mb-3 sm:mb-4" />

              {/* Description */}
              <p className="text-[12.5px] sm:text-[14.5px] lg:text-[15px] text-gray-600 leading-relaxed mt-0.5">
                {reg.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ================= Bottom Trust Strip ================= */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 sm:mt-14 max-w-5xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 rounded-2xl border border-[#4f2e80]/10 bg-gradient-to-r from-[#4f2e80]/[0.04] via-white to-[#4a72ff]/[0.04] px-4 py-4 sm:px-6 sm:py-4">
            <div className="flex items-center gap-2 text-[11.5px] sm:text-xs font-medium text-gray-600">
              <ShieldCheck className="w-4 h-4 text-[#4f2e80]" />
              Aligned with UAE Federal & Cabinet Regulations
            </div>
            <span className="hidden sm:block w-px h-4 bg-[#4f2e80]/20" />
            <div className="flex items-center gap-2 text-[11.5px] sm:text-xs font-medium text-gray-600">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              Updated to 2025 requirements
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}