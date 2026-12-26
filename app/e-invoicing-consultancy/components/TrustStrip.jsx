"use client";

import { motion } from "framer-motion";
import { MapPin, LayoutGrid, Globe, ShieldCheck } from "lucide-react";

const TRUST_ITEMS = [
  {
    id: "dubai-team",
    icon: MapPin,
    text: "Dubai-based ERP and e-invoicing implementation team",
    bgClass: "bg-gradient-to-br from-[#f3effb] via-[#faf8fd] to-[#f4f1fb]",
  },
  {
    id: "erp-certified",
    icon: LayoutGrid,
    text: "Certified on Odoo, Microsoft Dynamics 365 and NetSuite",
    bgClass: "bg-gradient-to-br from-[#f7f4fc] via-[#f3effb] to-[#faf8fd]",
  },
  {
    id: "asp-integration",
    icon: Globe,
    text: "We integrate with your accredited ASP (Peppol, 5-corner model)",
    bgClass: "bg-gradient-to-br from-[#f3effb] via-[#faf8fd] to-[#f4f1fb]",
  },
  {
    id: "uae-built",
    icon: ShieldCheck,
    text: "Built for the UAE: FTA e-invoicing, VAT and PINT AE format",
    bgClass: "bg-gradient-to-br from-[#f7f4fc] via-[#f3effb] to-[#faf8fd]",
  },
];

// Explicit per-breakpoint dividers so borders never double up or disappear
const BORDER_CLASSES = [
  "border-b border-[#4f2e80]/10 sm:border-r lg:border-b-0",
  "border-b border-[#4f2e80]/10 lg:border-r lg:border-b-0",
  "border-b border-[#4f2e80]/10 sm:border-b-0 sm:border-r",
  "",
];

export default function TrustStrip() {
  return (
    <section
      aria-label="Key E-Invoicing Capabilities"
      className="bg-white py-5 sm:py-8"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#4f2e80]/12 shadow-xs sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: index * 0.06 }}
                className={`group flex flex-row items-center gap-4 p-4 sm:flex-col sm:items-start sm:justify-between sm:gap-5 sm:p-6 lg:p-7 ${BORDER_CLASSES[index]}`}
              >
                {/* Circular Soft Violet Badge */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#4f2e80]/15 bg-gradient-to-br from-[#4f2e80]/15 via-[#8b6cc4]/15 to-white text-[#4f2e80] shadow-2xs transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
                  <Icon size={19} strokeWidth={2} />
                </div>

                {/* Single Concise Feature Statement */}
                <p className="text-[14px] leading-snug font-bold text-slate-900 sm:text-[15px] lg:text-base">
                  {item.text}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}