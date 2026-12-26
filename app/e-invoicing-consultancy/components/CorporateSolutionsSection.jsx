"use client";

import { motion } from "framer-motion";
import {
  Building2,
  GitBranch,
  Layers,
  ShieldCheck,
  Workflow,
  Database,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const DELIVERY_PILLARS = [
  "Solution planning & architecture",
  "ASP coordination & selection criteria",
  "ERP integration & data mapping",
  "Workflow review & testing",
  "Multi-entity rollout sequencing",
  "VAT & transfer pricing alignment",
];

const ADVISORY_HIGHLIGHTS = [
  {
    id: "architecture",
    icon: Layers,
    title: "Architecture & Advisory",
    description:
      "We advise on architecture decisions, ASP selection criteria, multi-entity rollout sequencing, and how to align your e-invoicing setup with your existing VAT compliance and transfer pricing frameworks. Our corporate advisory ensures that your e-invoicing programme supports both technical compliance and broader tax governance objectives.",
  },
  {
    id: "tailored-fit",
    icon: ShieldCheck,
    title: "Tailored to Your Scale",
    description:
      "Our recommendations take into account business size, transaction volumes, existing software and operational requirements, helping companies select an e-invoicing solution that works with their existing systems.",
  },
];

const MULTI_ENTITY_CHECKS = [
  { id: "workflows", icon: Workflow, label: "Invoice Workflows" },
  { id: "records", icon: Database, label: "Customer & Supplier Records" },
  { id: "approvals", icon: CheckCircle2, label: "Approval Procedures" },
  { id: "reporting", icon: GitBranch, label: "Reporting Requirements" },
];

export default function CorporateSolutionsSection({ onBookDemo }) {
  const handleDemoClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };

  return (
    <section
      id="corporate-solutions"
      aria-labelledby="corporate-solutions-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
    >
      {/* Subtle ambient glow */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-20 h-64 w-64 rounded-full bg-[#4f2e80]/[0.05] blur-3xl"
      /> */}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: Overview & Delivery Scope */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Heading & Enterprise Overview */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-white px-3 py-1 text-xs font-semibold text-[#4f2e80]">
              <Building2 size={13} className="text-[#4f2e80]" />
              <span>Enterprise &amp; Multi-Entity</span>
            </div>

            <h2
              id="corporate-solutions-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl lg:leading-[1.15]"
            >
              Corporate E-Invoicing{" "}
              <span className="text-[#4f2e80]">Solutions UAE</span>
            </h2>

            <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
              For large enterprises and corporate groups with high invoice
              volumes, complex supply chains, multiple entities or existing ERP
              configurations, our corporate e-invoicing solutions in the UAE are
              designed to support complex implementation requirements at scale.
            </p>

            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Our corporate e-invoicing solutions in the UAE cover solution
              planning, ASP coordination, ERP integration, invoice data mapping,
              workflow review, testing and implementation support. We also help
              businesses plan the rollout across different entities and align
              e-invoicing processes with their existing VAT and tax compliance
              procedures.
            </p>
          </motion.div>

          {/* Right: Compact Coverage Checklist Card */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06 }}
            className="rounded-2xl border border-[#4f2e80]/15 bg-white p-5 shadow-sm lg:col-span-6 sm:p-6"
          >
            <h3 className="text-xs font-bold tracking-wider text-[#4f2e80] uppercase">
              End-to-End Corporate Scope
            </h3>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {DELIVERY_PILLARS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#4f2e80]/10 bg-[#faf8fd] px-3 py-2.5"
                >
                  <CheckCircle2
                    size={15}
                    className="mt-0.5 shrink-0 text-[#4f2e80]"
                  />
                  <span className="text-xs font-semibold text-slate-800">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5">
              <a
                href="#book-demo"
                onClick={handleDemoClick}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4f2e80] px-5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#4f2e80]/20 transition hover:bg-[#3f2368] sm:w-auto sm:text-sm"
              >
                <span>Discuss Your Corporate Rollout</span>
                <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={12} />
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Middle Row: 2-Column Advisory & Governance Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
          {ADVISORY_HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className="rounded-2xl border border-[#4f2e80]/12 bg-white p-5 shadow-2xs sm:p-6"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4f2e80]/10 text-[#4f2e80]">
                    <Icon size={17} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 sm:text-base">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Strip: Multi-Entity Process Review */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.1 }}
          className="mt-6 rounded-2xl border border-[#4f2e80]/20 bg-white p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-sm font-extrabold text-slate-900 sm:text-base">
                Multi-Entity &amp; High-Volume Process Review
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                For businesses managing multiple entities or high invoice
                volumes, corporate e-invoicing solutions should account for
                differences in invoice workflows, customer and supplier records,
                approval procedures and reporting requirements. Reviewing these
                processes before implementation helps maintain consistent
                invoice data and plan a rollout that fits the organisation’s
                existing systems.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 lg:col-span-5">
              {MULTI_ENTITY_CHECKS.map((check) => {
                const Icon = check.icon;
                return (
                  <div
                    key={check.id}
                    className="flex items-center gap-2 rounded-xl border border-[#4f2e80]/12 bg-white/90 px-3 py-2.5 text-[11px] font-semibold text-slate-800 sm:text-xs"
                  >
                    <Icon size={14} className="shrink-0 text-[#4f2e80]" />
                    <span className="leading-tight">{check.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}