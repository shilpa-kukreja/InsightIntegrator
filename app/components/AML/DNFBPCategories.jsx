"use client";

import {
  Building,
  FileText,
  Briefcase,
  Users,
  Scale,
  Gem,
  Coins,
  Calculator,
  Car,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";

export default function DNFBPCategories() {
  const categories = [
    {
      title: "Real Estate Brokers & Agents",
      description: "Involved in buying, selling, or leasing property",
      icon: <Building className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Auditors & Accountants",
      description: "Providing accounting, audit, bookkeeping, or financial services",
      icon: <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Corporate Service Providers",
      description: "Setting up or managing companies and legal structures",
      icon: <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Trust & Company Service Providers",
      description: "Offering nominee, directorship, or registered office services",
      icon: <Users className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Law Firms & Legal Consultants",
      description: "When involved in certain financial, corporate, or trust-related transactions",
      icon: <Scale className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Dealers in Precious Metals & Stones",
      description: "Such as gold, diamonds, and jewellery",
      icon: <Gem className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Virtual Asset Service Providers (VASPs)",
      description: "Including crypto exchanges and wallet providers",
      icon: <Coins className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Tax Consultants & Advisors",
      description: "Advising on tax and wealth structuring involving high-risk financial flows",
      icon: <Calculator className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
    {
      title: "Luxury Goods & High-Value Dealers",
      description: "Trading art, cars, yachts & antiques, vulnerable to money laundering",
      icon: <Car className="w-5 h-5 sm:w-6 sm:h-6 text-[#4f2e80]" />,
    },
  ];

  return (
    <section id="dnfbp-categories" className="py-10 sm:py-16 bg-white">
      <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= Section Header ================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4f2e80]/10 border border-[#4f2e80]/20 mb-4">
            <ShieldCheck className="w-3.5 h-3.5 text-[#4f2e80]" />
            <span className="text-[11px] sm:text-sm font-bold tracking-[0.18em] text-[#4f2e80] uppercase">
              DNFBP Categories
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 mb-3 sm:mb-4 leading-tight">
            Who is Considered a DNFBP in the UAE?
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 px-2">
            According to Federal Decree-Law No. 10 of 2025 and Cabinet Resolution No. 134 of 2025,
            the following entities are classified as DNFBPs:
          </p>
        </div>

        {/* ================= Categories Grid ================= */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className="group relative bg-white p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border border-gray-100 shadow-[0_2px_10px_-3px_rgba(79,46,128,0.08)] hover:shadow-lg hover:border-[#4f2e80]/30 hover:-translate-y-0.5 transition-all duration-300 flex flex-col"
            >
              {/* subtle top accent on hover */}
              <div className="absolute top-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#4f2e80] to-[#7b5aa6] group-hover:w-full transition-all duration-500 rounded-t-xl sm:rounded-t-2xl" />

              {/* Number badge */}
              <span className="absolute top-3 right-3 text-[10px] font-bold tabular-nums text-gray-300 group-hover:text-[#4f2e80]/60 transition-colors duration-300">
                0{index + 1}
              </span>

              {/* Icon */}
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-lg sm:rounded-xl bg-gradient-to-br from-[#4f2e80]/10 to-[#7b5aa6]/10 border border-[#4f2e80]/15 flex items-center justify-center flex-shrink-0 mb-2.5 sm:mb-4 group-hover:from-[#4f2e80]/15 group-hover:to-[#7b5aa6]/15 transition-colors duration-300">
                {category.icon}
              </div>

              {/* Title */}
              <h3 className="text-[12.5px] sm:text-[16px] font-bold text-gray-900 leading-snug mb-1.5 sm:mb-2 pr-4">
                {category.title}
              </h3>

              {/* Description */}
              <p className="text-[11px] sm:text-[13.5px] text-gray-600 leading-relaxed flex-grow">
                {category.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* ================= Bottom Callout ================= */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10 sm:mt-16"
        >
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#4f2e80]/10 bg-gradient-to-br from-[#4f2e80]/[0.05] via-white to-[#4a72ff]/[0.05] p-5 sm:p-8">
            {/* decorative orb */}
            <div className="absolute -top-20 -right-20 w-56 h-56 rounded-full bg-[#4f2e80]/10 blur-3xl pointer-events-none" />

            <div className="relative flex items-start gap-3 sm:gap-4">
              <div className="flex-shrink-0 w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-[#4f2e80] to-[#7b5aa6] flex items-center justify-center shadow-md shadow-[#4f2e80]/25">
                <ShieldCheck className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-white" />
              </div>

              <p className="text-[13px] sm:text-base text-gray-600 leading-relaxed pt-0.5">
                These sectors are particularly vulnerable to money laundering risks due to the
                nature of the transactions they handle, which are high-value, cross-border, or
                complex. If your business operates in any of these sectors,{" "}
                <span className="font-semibold text-gray-800">
                  you are legally required to comply with AML/CFT/CPF regulations and register with
                  the goAML system
                </span>{" "}
                operated by the UAE's Financial Intelligence Unit (FIU).
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}