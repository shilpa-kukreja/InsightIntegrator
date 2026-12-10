"use client";

import { ArrowRight, Phone, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

/* ---------- reusable WhatsApp icon ---------- */
const WhatsAppIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function DNFBPCTA() {
  const whatsappNumber = "971526806400";
  const whatsappMessage = encodeURIComponent("Hi I am looking for AML services");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#4f2e80] via-[#5d3a94] to-[#2e1a4d] py-10 sm:py-20 px-4 sm:px-6 lg:px-8">
      {/* ================= Decorative Background ================= */}
      {/* soft orbs */}
      {/* <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#9d7dff]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#7b5aa6]/25 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-white/[0.03] blur-2xl" /> */}

      {/* subtle grid pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* ================= Content ================= */}
      <div className="relative max-w-4xl mx-auto text-center flex flex-col items-center">

        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm mb-5 sm:mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-[#c9b3ff]" />
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] text-white/90 uppercase">
            Free Compliance Review
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-white mb-3 sm:mb-4 tracking-tight leading-tight max-w-3xl"
        >
          Not Sure if Your Business Qualifies as a{" "}
          <span className="relative inline-block whitespace-nowrap">
            <span className="relative z-10">DNFBP?</span>
            <span className="absolute bottom-1 left-0 w-full h-2 sm:h-2.5 bg-[#9d7dff]/40 rounded-full -rotate-1" />
          </span>
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-sm sm:text-base md:text-lg text-purple-100/90 mb-7 sm:mb-9 max-w-2xl leading-relaxed px-2"
        >
          Our top AML experts in Dubai can review your setup and guide you to full compliance.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto px-2 sm:px-0"
        >
          {/* Primary — WhatsApp */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex items-center justify-center gap-2 bg-white text-[#4f2e80] font-bold text-sm sm:text-base py-3.5 px-6 sm:px-7 rounded-full transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-xl hover:-translate-y-0.5 overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-[#4f2e80]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            <WhatsAppIcon className="relative z-10 w-4 h-4 sm:w-5 sm:h-5 text-[#25D366]" />
            <span className="relative z-10">Contact on WhatsApp</span>
            <ArrowRight
              size={16}
              className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>

          {/* Secondary — Call */}
          <a
            href="tel:+971526806400"
            className="group flex items-center justify-center gap-2 border border-white/30 bg-white/5 backdrop-blur-sm text-white font-semibold text-sm sm:text-base py-3.5 px-6 sm:px-7 rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/50 hover:-translate-y-0.5"
          >
            <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
            <span>Call Us Now</span>
          </a>
        </motion.div>

        {/* Trust markers */}
        {/* <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] sm:text-xs text-purple-100/70"
        >
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#9d7dff]" />
            UAE Regulatory Experts
          </span>
          <span className="hidden sm:inline w-px h-3 bg-white/20" />
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            Response within 30 mins
          </span>
          <span className="hidden sm:inline w-px h-3 bg-white/20" />
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9d7dff]" />
            100% Confidential
          </span>
        </motion.div> */}

      </div>
    </section>
  );
}