"use client";

import { Check, Trophy, Award, Sparkles, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

/* ---------- reusable WhatsApp icon ---------- */
const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function AMLCompliancePackages() {
  const whatsappNumber = "971526806400";
  const whatsappMessage = encodeURIComponent("Hi I am looking for AML services");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const silverFeatures = [
    "goAML Registration",
    "EOCN Clarification/Sanctions List Subscription",
    "Policies & Procedures",
    "Reliable PEP & Sanction Screening",
  ];

  const goldFeatures = [
    "goAML Registration",
    "EOCN Clarification/Sanctions List Subscription",
    "Policies & Procedures",
    "Reliable PEP & Sanction Screening",
    "CDD & EDD",
    "Risk Assessment",
    "Ongoing Transaction Monitoring Framework",
    "Training to Compliance/Employees/Agents",
    "Quarterly Compliance Report",
    "Filing STR/SAR to goAML Portal",
  ];

  return (
    <section id="aml-packages" className="py-10 sm:py-12 bg-gradient-to-b from-gray-50/70 to-white">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= Section Header ================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4f2e80]/10 border border-[#4f2e80]/20 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#4f2e80]" />
            <span className="text-[11px] sm:text-sm font-bold tracking-[0.18em] text-[#4f2e80] uppercase">
              Packages
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-4 leading-tight">
            Our AML Compliance Packages
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 px-2">
            Choose an AML (Anti Money Laundering) compliance package that fits your business needs.
          </p>
        </div>

        {/* ================= Cards Container ================= */}
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto items-stretch">

          {/* ---------------- Silver Package ---------------- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative bg-white rounded-2xl sm:rounded-3xl border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#4f2e80]/30 transition-all duration-300 flex flex-col overflow-hidden"
          >
            {/* top accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-gray-300 to-gray-400" />

            <div className="p-6 sm:p-8 flex-grow">
              <div className="flex justify-between items-start mb-5 sm:mb-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Silver</h3>
                  <p className="text-gray-500 italic mt-1 text-sm sm:text-base">
                    For a newly registered company
                  </p>
                </div>
                <div className="p-2.5 sm:p-3 bg-gray-50 border border-gray-100 rounded-xl">
                  <Award className="w-6 h-6 sm:w-8 sm:h-8 text-gray-500" />
                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-gray-200 via-gray-100 to-transparent mb-5 sm:mb-6" />

              <ul className="space-y-3 sm:space-y-4">
                {silverFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#4f2e80]/10 flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#4f2e80]" strokeWidth={3} />
                    </span>
                    <span className="text-sm sm:text-base text-gray-700 leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 pt-0 mt-auto">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold bg-[#4f2e80] hover:bg-[#3d2363] transition-colors duration-300 shadow-lg shadow-[#4f2e80]/20"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Get Started
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>

          {/* ---------------- Gold Package (Highlighted) ---------------- */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="relative bg-white rounded-2xl sm:rounded-3xl border-2 border-[#4f2e80] shadow-xl shadow-[#4f2e80]/15 hover:shadow-2xl hover:shadow-[#4f2e80]/25 transition-all duration-300 flex flex-col overflow-visible md:scale-[1.02]"
          >
            {/* Most Popular badge */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#4f2e80] to-[#7b5aa6] text-white text-[11px] sm:text-xs font-bold tracking-wider uppercase shadow-lg shadow-[#4f2e80]/40">
                <Sparkles className="w-3.5 h-3.5" />
                Most Popular
              </div>
            </div>

            {/* top accent */}
            <div className="h-1.5 w-full bg-gradient-to-r from-[#4f2e80] via-[#7b5aa6] to-[#4f2e80] rounded-t-2xl" />

            <div className="p-6 sm:p-8 flex-grow pt-8 sm:pt-9">
              <div className="flex justify-between items-start mb-5 sm:mb-6">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-gray-900">Gold</h3>
                  <p className="text-gray-500 italic mt-1 text-sm sm:text-base">
                    For a scaling or established company
                  </p>
                </div>
                <div className="p-2.5 sm:p-3 bg-[#4f2e80]/10 border border-[#4f2e80]/20 rounded-xl">
                  <Trophy className="w-6 h-6 sm:w-8 sm:h-8 text-[#4f2e80]" />
                </div>
              </div>

              <div className="h-px w-full bg-gradient-to-r from-[#4f2e80]/30 via-[#4f2e80]/10 to-transparent mb-5 sm:mb-6" />

              <ul className="space-y-3 sm:space-y-4">
                {goldFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="flex-shrink-0 mt-0.5 w-5 h-5 rounded-full bg-[#4f2e80] flex items-center justify-center shadow-sm shadow-[#4f2e80]/30">
                      <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    </span>
                    <span className="text-sm sm:text-base text-gray-700 leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 sm:p-8 pt-0 mt-auto">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex w-full items-center justify-center gap-2 py-3.5 rounded-xl text-white font-semibold bg-gradient-to-r from-[#4f2e80] to-[#7b5aa6] hover:from-[#3d2363] hover:to-[#6a4b95] transition-all duration-300 shadow-lg shadow-[#4f2e80]/30 overflow-hidden"
              >
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <WhatsAppIcon className="relative z-10 w-5 h-5" />
                <span className="relative z-10">Get Started</span>
                <ArrowRight
                  size={17}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </motion.div>

        </div>

        {/* ================= Trust Footer ================= */}
        {/* <div className="mt-10 sm:mt-14 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-center">
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
            <Check className="w-4 h-4 text-green-600" strokeWidth={3} />
            UAE Regulatory Compliant
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
            <Check className="w-4 h-4 text-green-600" strokeWidth={3} />
            Free Initial Consultation
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-500">
            <Check className="w-4 h-4 text-green-600" strokeWidth={3} />
            Dedicated Compliance Expert
          </div>
        </div> */}
      </div>
    </section>
  );
}