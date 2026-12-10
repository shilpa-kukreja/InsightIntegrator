"use client";

import {
  Shield,
  Users,
  Globe,
  FileText,
  BarChart,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

/* ---------- reusable WhatsApp icon ---------- */
const WhatsAppIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function AMLServices() {
  const whatsappNumber = "971526806400";
  const whatsappMessage = encodeURIComponent("Hi I am looking for AML services");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  const services = [
    {
      title: "goAML Registration",
      description:
        "We take care of your FIU registration so your business is officially listed and ready for ongoing reporting.",
      icon: <Shield className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    },
    {
      title: "Custom AML Policies",
      description:
        "Tailored policies built for your business type, risk profile, and industry. Always legally compliant.",
      icon: <Users className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    },
    {
      title: "Periodic AML/CFT/CPF Report",
      description:
        "We prepare periodic AML compliance report for you to stay compliant and stress-free.",
      icon: <Globe className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    },
    {
      title: "Compliance Framework Setup",
      description:
        "Clear roles, responsibilities, and internal controls designed to pass regulatory review every time.",
      icon: <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    },
    {
      title: "Risk Assessments & KYC",
      description:
        "We guide you through risk questionnaires, transaction checks & KYC to build a strong, risk-based approach.",
      icon: <BarChart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    },
    {
      title: "Inspection Support",
      description:
        "Facing an inspection? We prepare your documents, strategy, and team so you pass with confidence.",
      icon: <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    },
    {
      title: "Sanctions Screening",
      description:
        "We implement tools to help you detect and block sanctioned entities before they become a risk.",
      icon: <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    },
    {
      title: "Regulatory Reporting",
      description:
        "Timely goAML and TFS reports filed correctly so you avoid fines or compliance issues.",
      icon: <BarChart className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    },
    {
      title: "AML Audit Assistance",
      description:
        "Be audit-ready at all times. Our team ensures your policies, reports, and records meet AML UAE standards.",
      icon: <RefreshCw className="w-5 h-5 sm:w-6 sm:h-6 text-white" />,
    },
  ];

  return (
    <section id="aml-services" className="py-10 sm:py-12 bg-gradient-to-b from-white to-gray-50/70">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= Section Header ================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4f2e80]/10 border border-[#4f2e80]/20 mb-4">
            <span className="text-[11px] sm:text-sm font-bold tracking-[0.18em] text-[#4f2e80] uppercase">
              Services
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-4 leading-tight">
            Anti Money Laundering Compliance Services in Dubai
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 px-2">
            We help DNFBPs in the UAE meet all AML/CFT/CPF requirements with ease, whether you're
            setting up for the first time or upgrading your framework. Our experts ensure you're
            not just compliant, but always audit-ready.
          </p>
        </div>

        {/* ================= Services Grid ================= */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#4a72ff]/30 transition-all duration-300 flex flex-col p-5 sm:p-6 overflow-hidden"
            >
              {/* subtle top accent on hover */}
              <div className="absolute top-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#4a72ff] to-[#4f2e80] group-hover:w-full transition-all duration-500" />

              {/* Number badge */}
              <span className="absolute top-4 right-4 text-[10px] sm:text-[11px] font-bold tabular-nums text-gray-300 group-hover:text-[#4a72ff]/60 transition-colors duration-300">
                0{index + 1}
              </span>

              {/* Icon + Title row */}
              <div className="flex items-start gap-3 mb-3 sm:mb-4">
                <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-[#4a72ff] to-[#3b5dd9] flex items-center justify-center shadow-md shadow-blue-500/20 flex-shrink-0">
                  {service.icon}
                </div>
                <h3 className="text-[15px] sm:text-lg font-bold text-gray-900 leading-tight pt-1 pr-6">
                  {service.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-[13px] sm:text-sm text-gray-600 leading-relaxed flex-grow mb-4 sm:mb-6">
                {service.description}
              </p>

              {/* WhatsApp CTA — full width on mobile, pill on desktop */}
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex w-full sm:w-max items-center justify-center gap-2 px-4 py-2.5 rounded-lg sm:rounded-full text-white text-[13px] sm:text-sm font-semibold bg-[#25D366] hover:bg-[#1ebe5a] active:scale-[0.98] transition-all duration-300 shadow-sm hover:shadow-md mt-auto"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Contact Now
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover/btn:translate-x-1"
                />
              </a>
            </motion.div>
          ))}
        </div>

        {/* ================= Bottom Info Section ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 sm:mt-20"
        >
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#4f2e80]/10 bg-gradient-to-br from-[#4f2e80]/[0.04] via-white to-[#4a72ff]/[0.05] p-6 sm:p-10">
            {/* decorative blur orbs */}
            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#4f2e80]/10 blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 rounded-full bg-[#4a72ff]/10 blur-3xl pointer-events-none" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#4f2e80]/20 mb-4 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4f2e80] animate-pulse" />
                <span className="text-[11px] sm:text-sm font-bold tracking-[0.18em] text-[#4f2e80] uppercase">
                  AML Services
                </span>
              </div>

              <h2 className="text-xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 sm:mb-6 leading-tight">
                What Are AML Compliance Services in the UAE?
              </h2>

              <div className="space-y-3 sm:space-y-4 text-[13px] sm:text-lg text-gray-600 leading-relaxed">
                <p>
                  AML (Anti-Money Laundering) compliance services in the UAE are specialised
                  solutions that help businesses identify, prevent, and report suspicious financial
                  activities. These services protect companies from risks associated with money
                  laundering, terrorist financing, and other unlawful financial practices, while
                  ensuring full compliance with UAE regulations.
                </p>
                <p className="font-medium text-gray-700 border-l-2 border-[#4f2e80]/40 pl-4 bg-white/60 rounded-r-lg py-2 pr-3">
                  In the UAE, Designated Non-Financial Businesses and Professions (DNFBPs) are
                  legally required to follow these rules, often without realising it.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}