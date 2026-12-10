"use client";

import { motion } from "framer-motion";
import { Star, Quote, ShieldCheck, BadgeCheck } from "lucide-react";

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "At first, I wasn't sure whether my company even qualified as a DNFBP. Insight Integrators' experts made it simple, clarified the requirements, and built our AML framework without delays.",
      author: "Managing Director",
      role: "Real Estate Brokerage, Dubai",
    },
    {
      quote:
        "With regulations shifting so often, we struggled to keep up. Insight Integrators didn't just design our AML policies; they streamlined our audit prep by 40%. For once, we feel ahead of compliance instead of catching up.",
      author: "Finance Manager",
      role: "Gold Trading Company, UAE",
    },
    {
      quote:
        "We needed AML compliance fast to onboard international partners. Insight Integrators' team acted quickly, aligned our policies with VARA(Virtual Assets Regulatory Authority) guidelines, and gave us the confidence to expand without fear of regulatory setbacks.",
      author: "CEO",
      role: "FinTech Startup, UAE",
    },
  ];

  // small helper for avatar initials
  const getInitials = (text) =>
    text
      .split(" ")
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-gradient-to-b from-white to-gray-50/70 py-10 sm:py-20"
    >
      {/* subtle background accents */}
      <div className="pointer-events-none absolute -top-24 -left-20 w-72 h-72 rounded-full bg-[#4f2e80]/[0.04] blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 -right-20 w-72 h-72 rounded-full bg-[#4a72ff]/[0.04] blur-3xl" />

      <div className="relative max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* ================= Section Header ================= */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4f2e80]/10 border border-[#4f2e80]/20 mb-4">
            <Star className="w-3.5 h-3.5 text-[#4f2e80] fill-[#4f2e80]" />
            <span className="text-[11px] sm:text-sm font-bold tracking-[0.18em] text-[#4f2e80] uppercase">
              Testimonials
            </span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-3 sm:mb-5 leading-tight">
            Our Clients' Trust{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="relative z-10">Says It All</span>
              <span className="absolute bottom-1 left-0 w-full h-2 sm:h-2.5 bg-[#4f2e80]/15 rounded-full -rotate-1" />
            </span>
          </h2>

          <p className="text-sm sm:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto px-2">
            Behind every rating and review is a business that found AML clarity with Insight
            Integrators.
          </p>
        </div>

        {/* ================= Testimonials Grid ================= */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group relative bg-white rounded-2xl p-5 sm:p-7 border border-[#4f2e80]/10 shadow-[0_2px_15px_-3px_rgba(79,46,128,0.07),0_10px_20px_-2px_rgba(79,46,128,0.04)] hover:shadow-xl hover:border-[#4f2e80]/25 hover:-translate-y-0.5 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* decorative oversized quote mark (background) */}
              <Quote
                className="pointer-events-none absolute -top-2 -right-2 w-20 h-20 sm:w-24 sm:h-24 text-[#4f2e80]/[0.05] group-hover:text-[#4f2e80]/[0.08] transition-colors duration-300"
                strokeWidth={1.5}
                fill="currentColor"
              />

              {/* top accent on hover */}
              <div className="absolute top-0 left-0 h-0.5 w-0 bg-gradient-to-r from-[#4f2e80] to-[#7b5aa6] group-hover:w-full transition-all duration-500" />

              {/* Star rating row */}
              <div className="relative flex items-center justify-between mb-3 sm:mb-4">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>

                {/* Verified tag */}
                <span className="inline-flex items-center gap-1 text-[10px] sm:text-[11px] font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full">
                  <BadgeCheck className="w-3 h-3" />
                  Verified
                </span>
              </div>

              {/* Quote text */}
              <p className="relative text-[13px] sm:text-[15px] text-gray-700 leading-relaxed flex-grow mb-5 sm:mb-7">
                {testimonial.quote}
              </p>

              {/* Author block */}
              <div className="relative flex items-center gap-3 pt-4 sm:pt-5 border-t border-gray-100">
                {/* Avatar with gradient + initials */}
                <div className="flex-shrink-0 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-gradient-to-br from-[#4f2e80] to-[#7b5aa6] flex items-center justify-center text-white font-bold text-[12px] sm:text-[13px] shadow-md shadow-[#4f2e80]/25 ring-2 ring-white">
                  {getInitials(testimonial.author)}
                </div>

                <div className="min-w-0">
                  <h4 className="font-bold text-gray-900 text-[13.5px] sm:text-[15px] leading-tight truncate">
                    {testimonial.author}
                  </h4>
                  <p className="text-gray-500 text-[11.5px] sm:text-[13px] mt-0.5 leading-snug">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ================= Trust Footer Strip ================= */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-10 sm:mt-14 max-w-4xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 rounded-2xl border border-[#4f2e80]/10 bg-gradient-to-r from-[#4f2e80]/[0.04] via-white to-[#4a72ff]/[0.04] px-4 py-4 sm:px-6 sm:py-4">
            <div className="flex items-center gap-2 text-[11.5px] sm:text-xs font-medium text-gray-600">
              <ShieldCheck className="w-4 h-4 text-[#4f2e80]" />
              Trusted by DNFBPs across the UAE
            </div>
            <span className="hidden sm:block w-px h-4 bg-[#4f2e80]/20" />
            <div className="flex items-center gap-2 text-[11.5px] sm:text-xs font-medium text-gray-600">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              5.0 average client rating
            </div>
            <span className="hidden sm:block w-px h-4 bg-[#4f2e80]/20" />
            <div className="flex items-center gap-2 text-[11.5px] sm:text-xs font-medium text-gray-600">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              100% confidential
            </div>
          </div>
        </motion.div> */}

      </div>
    </section>
  );
}