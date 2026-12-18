"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  CalendarDays,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Globe,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function Footer({ onBookDemo }) {

 const handleReadinessClick = (e) => {
    if (typeof onBookDemo === "function") {
      e.preventDefault();
      onBookDemo();
    }
  };




  /* ✅ Contact info open by default on mobile */
  const [openContact, setOpenContact] = useState(true);
  const [openServices, setOpenServices] = useState(false);

  return (
    <>
      {/* ===================== FOOTER ===================== */}
      <footer className="relative bg-gray-900 text-gray-200 overflow-hidden">
        {/* subtle top glow */}
        <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-[#4f2e80]/20 blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-12 sm:py-16 grid gap-10 sm:gap-12 md:grid-cols-3">

          {/* ================= Brand ================= */}
          <div className="space-y-4">
            <img
              src="/landingimages/image/logo-white.png"
              alt="Insight Integrators"
              className="w-32 sm:w-36"
            />
            <p className="text-sm leading-relaxed text-gray-300">
              <strong className="text-white">Insight Integrators L.L.C - FZ</strong> is an
              independent advisory firm specializing in compliance, audit, governance, and risk
              advisory.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10.5px] sm:text-[11px] font-medium text-gray-300">
                <ShieldCheck className="w-3 h-3 text-[#9d7dff]" />
                Confidential
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10.5px] sm:text-[11px] font-medium text-gray-300">
                <Globe className="w-3 h-3 text-[#9d7dff]" />
                Independent
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[10.5px] sm:text-[11px] font-medium text-gray-300">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                Regulator-Focused
              </span>
            </div>
          </div>

          {/* ================= Contact Information ================= */}
          <div>
            <button
              onClick={() => setOpenContact(!openContact)}
              className="w-full flex items-center justify-between md:pointer-events-none group"
              aria-expanded={openContact}
            >
              <h4 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
                <span className="w-1 h-4 rounded-full bg-[#9d7dff]" />
                Contact Information
              </h4>
              <span className="md:hidden grid h-7 w-7 place-items-center rounded-full bg-white/5 border border-white/10 text-gray-300 transition-colors group-hover:bg-white/10">
                {openContact ? (
                  <Minus size={15} />
                ) : (
                  <Plus size={15} />
                )}
              </span>
            </button>

            <ul
              className={`mt-4 space-y-3 text-sm transition-all duration-300
                ${openContact ? "block" : "hidden"} md:block`}
            >
              <li>
                <a
                  href="tel:+971526806400"
                  className="group flex items-center gap-3 rounded-lg -mx-2 px-2 py-1.5 text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#4f2e80]/40 border border-[#9d7dff]/20 text-[#c9b3ff] flex-shrink-0 group-hover:bg-[#4f2e80]/60 transition-colors">
                    <Phone className="w-3.5 h-3.5" />
                  </span>
                  <span className="leading-snug">+971526806400</span>
                </a>
              </li>

              <li>
                <a
                  href="https://insightintegrators.ae/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 rounded-lg -mx-2 px-2 py-1.5 text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#4f2e80]/40 border border-[#9d7dff]/20 text-[#c9b3ff] flex-shrink-0 group-hover:bg-[#4f2e80]/60 transition-colors">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <span className="leading-snug break-all">
                    https://insightintegrators.ae/
                  </span>
                </a>
              </li>

              <li>
                <div className="flex items-center gap-3 rounded-lg -mx-2 px-2 py-1.5 text-gray-300">
                  <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#4f2e80]/40 border border-[#9d7dff]/20 text-[#c9b3ff] flex-shrink-0">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <span className="leading-snug">United Arab Emirates</span>
                </div>
              </li>
            </ul>
          </div>

          {/* ================= CTA ================= */}
          <div className="flex flex-col space-y-4">
            <h4 className="text-base sm:text-lg font-semibold text-white flex items-center gap-2">
              <span className="w-1 h-4 rounded-full bg-[#9d7dff]" />
              Free Strategy Consultation
            </h4>

            <p className="text-sm text-gray-300 leading-relaxed">
              Schedule a free consultation with our senior advisory team.
            </p>

            <a
            href="#book-demo"
              onClick={handleReadinessClick}
        
              className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#4f2e80] to-[#7b5aa6] px-6 py-3 rounded-xl font-semibold text-white shadow-lg shadow-[#4f2e80]/30 hover:shadow-xl hover:shadow-[#4f2e80]/40 hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
              <CalendarDays className="relative z-10 w-5 h-5" />
              <span className="relative z-10">Book Consultation</span>
              <ArrowRight
                size={16}
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

            <p className="text-[11px] text-gray-500 pt-1">
              Response within 30 minutes • 100% confidential
            </p>
          </div>
        </div>

        {/* ================= Bottom Bar ================= */}
        <div className="relative border-t border-white/10">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 py-5 sm:py-6 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4 text-[11px] sm:text-xs text-gray-400 text-center md:text-left">
            <p>© {new Date().getFullYear()} Insight Integrators – UAE</p>
            <p className="tracking-wide">
              Compliance • Audit • Governance • Risk Advisory
            </p>
          </div>
        </div>
      </footer>

      {/* ===================== FLOATING BUTTONS ===================== */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-[100] flex flex-col gap-3 sm:gap-4">

        {/* ✅ CALL BUTTON — now RED */}
        <a
          href="tel:+971526806400"
          aria-label="Call Us"
          className="group relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#e63946] shadow-[0_12px_30px_rgba(230,57,70,0.45)] transition-all duration-300 hover:scale-110 hover:bg-[#d32f3f]"
        >
          <span className="absolute inset-0 rounded-full animate-ping bg-[#e63946]/30" />
          <Phone className="relative w-5 h-5 sm:w-6 sm:h-6 text-white" strokeWidth={2.2} />
        </a>

        {/* ✅ WHATSAPP BUTTON — green (kept, polished) */}
        <a
          href="https://wa.me/971526806400?text=Hello%20Insight%20Integrators,%20I%20would%20like%20to%20discuss%20compliance%20advisory."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="group relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25d366] shadow-[0_12px_30px_rgba(37,211,102,0.45)] transition-all duration-300 hover:scale-110 hover:bg-[#1ebe5a]"
        >
          <span className="absolute inset-0 rounded-full animate-ping bg-[#25d366]/30" />
          <FaWhatsapp className="relative w-6 h-6 sm:w-7 sm:h-7 text-white" />
        </a>

      </div>
    </>
  );
}