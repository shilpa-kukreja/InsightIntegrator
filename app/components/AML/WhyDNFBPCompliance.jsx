"use client";

import {
  Wrench,
  ShieldCheck,
  Search,
  Building2,
  Landmark,
  GlobeLock,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

/* ---------- reusable WhatsApp icon ---------- */
const WhatsAppIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function WhyDNFBPCompliance() {
  const whatsappNumber = "971526806400";
  const whatsappMessage = encodeURIComponent("Hi I am looking for AML services");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const reasons = [
    {
      title: "Legal Obligation",
      description:
        "UAE Ministry of Economy & FIU enforce strict AML UAE rules. Fines range from AED 50,000 to AED 10M.",
      icon: <Wrench className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#4f2e80]" />,
      highlight: true,
    },
    {
      title: "Risk Mitigation",
      description:
        "Detect suspicious activity early and reduce exposure to money laundering in the UAE.",
      icon: <ShieldCheck className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#4f2e80]" />,
    },
    {
      title: "Regulatory Scrutiny",
      description:
        "Non-compliant DNFBPs face audits, penalties, and even license suspension.",
      icon: <Search className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#4f2e80]" />,
    },
    {
      title: "Business Continuity",
      description:
        "AML compliance keeps operations smooth and supports strong banking relationships.",
      icon: <Building2 className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#4f2e80]" />,
    },
    {
      title: "Reputation & Trust",
      description:
        "Builds long-term credibility with clients, banks, and regulators.",
      icon: <Landmark className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#4f2e80]" />,
    },
    {
      title: "Global Blacklisting",
      description:
        "Non-compliance can land your business on watchlists, blocking access to banks & international partners.",
      icon: <GlobeLock className="w-5 h-5 sm:w-[22px] sm:h-[22px] text-[#4f2e80]" />,
    },
  ];

  return (
    <section
      id="why-dnfbp-aml"
      className="py-10 sm:py-20 bg-gradient-to-b from-gray-50/70 to-white"
    >
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-start">

          {/* ================= Left Column - Intro ================= */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6 lg:sticky lg:top-24">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4f2e80]/10 border border-[#4f2e80]/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4f2e80] animate-pulse" />
              <span className="text-[11px] sm:text-sm font-bold tracking-[0.18em] text-[#4f2e80] uppercase">
                DNFBP Compliance
              </span>
            </div>

            {/* Heading */}
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Why DNFBPs Can't Ignore{" "}
              <span className="relative inline-block">
                <span className="relative z-10">AML Compliance</span>
                <span className="absolute bottom-1 left-0 w-full h-2.5 bg-[#4f2e80]/15 -rotate-1 rounded" />
              </span>
            </h2>

            {/* Intro */}
            <p className="text-sm sm:text-lg text-gray-600 leading-relaxed">
              DNFBPs are on the frontline of AML regulations. If you deal with large transactions,
              cross-border clients, or high-value assets, you're a target for money laundering in
              Dubai.
            </p>

            {/* Warning Callout — richer on mobile */}
            <div className="relative overflow-hidden rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 to-orange-50/40 p-4 sm:p-5">
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-amber-200/40 blur-2xl pointer-events-none" />

              <div className="relative flex items-start gap-3">
                <div className="flex-shrink-0 w-9 h-9 rounded-xl bg-white border border-amber-200 flex items-center justify-center shadow-sm">
                  <AlertTriangle className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-amber-700/80 mb-1">
                    Important
                  </p>
                  <p className="text-[13px] sm:text-[15px] font-semibold text-gray-800 leading-snug">
                    Anti-Money Laundering compliance is crucial — and the key reasons are:
                  </p>
                </div>
              </div>
            </div>

            {/* Desktop-only CTA (appears below on desktop) */}
            <div className="hidden lg:block pt-2">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 shadow-lg shadow-green-500/25 hover:-translate-y-0.5"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Talk to an Expert
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
            </div>
          </div>

          {/* ================= Right Column - Reason Cards ================= */}
          <div className="lg:col-span-7">
            <div className="grid sm:grid-cols-2 gap-3.5 sm:gap-5">
              {reasons.map((reason, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`group relative bg-white rounded-2xl border p-4 sm:p-5 flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-0.5 ${
                    reason.highlight
                      ? "border-[#4f2e80]/30 shadow-md shadow-[#4f2e80]/10 hover:shadow-lg hover:shadow-[#4f2e80]/15"
                      : "border-gray-100 shadow-sm hover:shadow-md hover:border-[#4f2e80]/20"
                  }`}
                >
                  {/* top accent on hover */}
                  <div className="absolute top-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#4f2e80] to-[#7b5aa6] group-hover:w-full transition-all duration-500" />

                  {/* Number badge */}
                  <span className="absolute top-3.5 right-3.5 text-[10px] font-bold tabular-nums text-gray-300 group-hover:text-[#4f2e80]/60 transition-colors duration-300">
                    0{index + 1}
                  </span>

                  {/* Icon */}
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#4f2e80]/10 to-[#7b5aa6]/10 border border-[#4f2e80]/15 flex items-center justify-center flex-shrink-0 mb-3 group-hover:from-[#4f2e80]/15 group-hover:to-[#7b5aa6]/15 transition-colors duration-300">
                    {reason.icon}
                  </div>

                  {/* Title */}
                  <h3 className="text-[14px] sm:text-[16px] font-bold text-gray-900 leading-snug mb-1.5 pr-4">
                    {reason.title}
                  </h3>

                  {/* Description */}
                  <p className="text-[12.5px] sm:text-[14px] text-gray-600 leading-relaxed flex-grow">
                    {reason.description}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* Mobile-only CTA below cards */}
            <div className="lg:hidden mt-6">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex w-full items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] active:scale-[0.98] text-white px-6 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 shadow-lg shadow-green-500/25"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Talk to an Expert
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>
              <p className="mt-3 text-center text-[11px] text-gray-400">
                Free consultation • Response within 30 mins
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}