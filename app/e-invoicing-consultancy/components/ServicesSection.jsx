"use client";

import { motion } from "framer-motion";
import {
  Search,
  Network,
  Database,
  ShieldCheck,
  GraduationCap,
  Activity,
  ArrowUpRight,
} from "lucide-react";

const SERVICES = [
  {
    title: "Readiness Assessment",
    description:
      "We analyze IT systems, workflows, and B2B/B2G transaction volumes. We draft a tailored implementation roadmap.",
    icon: Search,
  },
  {
    title: "ASP Selection & Integration",
    description:
      "We help select the optimal Accredited Service Provider, assist with contract management, and support the integration process.",
    icon: Network,
  },
  {
    title: "ERP Integration & Technical Support",
    description:
      "We configure XML/JSON data transmission via Peppol, working with SAP, Oracle, and MS Dynamics.",
    icon: Database,
  },
  {
    title: "Tax Compliance",
    description:
      "We support businesses on applicable FTA requirements, reporting deadlines, electronic invoice retention, and regulatory compliance procedures.",
    icon: ShieldCheck,
  },
  {
    title: "Team Training",
    description:
      "Training for accountants and IT specialists, with instruction manuals provided in English and Arabic.",
    icon: GraduationCap,
  },
  {
    title: "Continuous Monitoring",
    description:
      "We monitor system performance 24/7, help resolve disruptions, and update settings as requirements change.",
    icon: Activity,
  },
];

export default function ServicesSection() {
  const scrollToForm = () => {
    const target =
      
      document.getElementById("book-demo");

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      const firstInput = target.querySelector("input, textarea, select");
      if (firstInput instanceof HTMLElement) {
        setTimeout(() => firstInput.focus({ preventScroll: true }), 450);
      }
    }
  };

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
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
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] text-slate-400 uppercase">
            <span className="h-[2px] w-4 rounded-full bg-[#4f2e80]" />
            <span>Our Services</span>
          </div>

          <h2
            id="services-heading"
            className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-[34px] lg:leading-[1.15]"
          >
            End-to-End E-Invoicing{" "}
            <span className="text-[#4f2e80]">Implementation Support</span>
          </h2>
        </motion.div>

        {/* 3x2 Services Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-8 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl bg-white p-5 transition sm:p-6 border border-slate-200/80 hover:border-[#4f2e80]/70 hover:shadow-md hover:shadow-[#4f2e80]/[0.04]"
              >
                <div className="grid h-9 w-9 place-items-center rounded-lg border border-[#4f2e80]/25 bg-[#4f2e80]/[0.05] text-[#4f2e80]">
                  <Icon size={16} strokeWidth={2} />
                </div>

                <h3 className="mt-4 text-sm font-bold text-slate-900 sm:text-base">
                  {service.title}
                </h3>

                <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Centered Free Consultation CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-7 flex justify-center sm:mt-9"
        >
          <button
            type="button"
            onClick={scrollToForm}
            className="group inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white py-1.5 pr-1.5 pl-5 text-xs font-semibold text-slate-900 shadow-2xs transition-all duration-200 hover:border-[#4f2e80] hover:text-[#4f2e80] cursor-pointer sm:text-sm"
          >
            <span>Free Consultation</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-[#4f2e80] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:bg-[#3f2368]">
              <ArrowUpRight size={15} />
            </span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}