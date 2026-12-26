"use client";

import { motion } from "framer-motion";
import {
  ClipboardCheck,
  Handshake,
  GitBranch,
  Database,
  Layers,
  Rocket,
  ShieldCheck,
  GraduationCap,
  FileCheck2,
  Activity,
} from "lucide-react";

const SERVICES = [
  {
    id: "readiness-gap-assessment",
    step: "01",
    phase: "assess",
    phaseLabel: "Assess & Select",
    icon: ClipboardCheck,
    title: "Readiness and gap assessment",
    description:
      "Review the client's invoicing processes, systems and data against the PINT AE requirements. Deliver a gap report and a prioritised action plan on einvoicing.",
  },
  {
    id: "asp-selection-support",
    step: "02",
    phase: "assess",
    phaseLabel: "Assess & Select",
    icon: Handshake,
    title: "⁠ASP onboarding",
    description:
      "Write the requirements, shortlist providers, score them, review the contract and service levels, and support negotiation.",
  },
  // {
  //   id: "process-redesign",
  //   step: "03",
  //   phase: "build",
  //   phaseLabel: "Build & Go-Live",
  //   icon: GitBranch,
  //   title: "Process redesign and procedures",
  //   description:
  //     "Document invoice-to-cash and purchase-to-pay flows, credit note and correction handling, and the process for rejected invoices.",
  // },
  // {
  //   id: "data-field-mapping",
  //   step: "04",
  //   phase: "build",
  //   phaseLabel: "Build & Go-Live",
  //   icon: Database,
  //   title: "Data and field mapping support",
  //   description:
  //     "Check customer and supplier master data and map the client's fields to the required invoice fields.",
  // },
  {
    id: "integration-oversight",
    step: "03",
    phase: "build",
    phaseLabel: "Build & Go-Live",
    icon: Layers,
    title: "System and integration oversight",
    description:
      "Manage requirements, vendors and timelines between the client's ERP team and the provider. We do not write code.",
  },
  {
    id: "testing-golive-support",
    step: "04",
    phase: "build",
    phaseLabel: "Build & Go-Live",
    icon: Rocket,
    title: "Testing and go-live support",
    description:
      "Prepare test scenarios, coordinate user acceptance testing and pilot runs, and set go or no-go criteria.",
  },
  {
    id: "controls-design",
    step: "05",
    phase: "assurance",
    phaseLabel: "Controls & Ongoing",
    icon: ShieldCheck,
    title: "Controls design for e-invoicing",
    description:
      "Design approvals, segregation of duties, access controls, reconciliations to the ledger and VAT returns, and an audit trail.",
  },
  {
    id: "training-change-management",
    step: "06",
    phase: "assurance",
    phaseLabel: "Controls & Ongoing",
    icon: GraduationCap,
    title: "Training and change management",
    description:
      "Role-based training for finance, sales, procurement and IT teams.",
  },
  {
    id: "post-golive-controls-review",
    step: "07",
    phase: "assurance",
    phaseLabel: "Controls & Ongoing",
    icon: FileCheck2,
    title: "Post-go-live controls review",
    description:
      "Independent review of how the process and controls are working, including exception handling and rejection rates. Written report.",
  },
  {
    id: "ongoing-monitoring-support",
    step: "08",
    phase: "assurance",
    phaseLabel: "Controls & Ongoing",
    icon: Activity,
    title: "AMC and priority support",
    description:
      "Annual maintenance and help whenever you need it.",
  },
];

export default function WhatWeDoSection() {
  return (
    <section
      id="services"
      aria-labelledby="what-we-do-heading"
      className="relative overflow-hidden bg-white py-10 sm:py-14"
    >
      {/* Subtle ambient brand glow */}
      {/* <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-0 h-72 w-72 rounded-full bg-[#4f2e80]/[0.05] blur-3xl"
      /> */}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Header Block */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          {/* <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-[#faf8fd] px-3.5 py-1 text-xs font-semibold text-[#4f2e80] shadow-2xs">
            <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
            <span>What we do · 10-Point Scope</span>
          </div> */}

          <h2
            id="what-we-do-heading"
            className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
          >
            We connect your  <span className="text-[#4f2e80]">ERP to your ASP</span>{" "}
            
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            <strong className="font-semibold text-slate-900">
              Insight Integrators
            </strong>{" "}
            guides your team from PINT AE gap assessment and ASP selection to
            go-live controls and ongoing monitoring.
          </p>
        </motion.div>

        {/* 10-Service Numbered Grid */}
        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: index * 0.03 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#4f2e80]/40 hover:shadow-md hover:shadow-[#4f2e80]/[0.06]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#4f2e80]/10 text-xs font-extrabold text-[#4f2e80] transition-colors group-hover:bg-[#4f2e80] group-hover:text-white">
                      {service.step}
                    </span>
                    {/* <Icon size={16} className="text-[#4f2e80]" /> */}
                  </div>

                  <h3 className="mt-3.5 text-sm leading-snug font-bold text-slate-900 group-hover:text-[#4f2e80]">
                    {service.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-6 text-[14px] leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </div>

                {/* <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-2.5 text-[11px] font-semibold text-[#4f2e80]">
                  <span>{service.phaseLabel}</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div> */}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}