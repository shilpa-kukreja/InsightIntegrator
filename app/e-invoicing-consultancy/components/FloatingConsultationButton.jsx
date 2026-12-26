"use client";

import { motion } from "framer-motion";

const WHATSAPP_DEMO_URL =
  "https://wa.me/971526806400?text=Hello%2C%20I%27m%20interested%20in%20your%20UAE%20E-Invoicing.%20Please%20share%20your%20pricing%20plans%20and%20subscription%20details.%20With%20the%20compliance%20deadline%20approaching%2C%20I%27d%20appreciate%20a%20quick%20response.";

export default function FloatingConsultationButton() {
  return (
    <motion.a
      href={WHATSAPP_DEMO_URL}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: 0.6 }}
      whileHover={{ x: -4 }}
      whileTap={{ scale: 0.96 }}
      aria-label="Free Consultation on WhatsApp"
      className="fixed right-0 top-1/2 -translate-y-1/2 z-[90] flex items-center justify-center cursor-pointer"
    >
      <span
        className="flex items-center justify-center bg-[#4f2e80] hover:bg-[#452477] text-white font-bold shadow-lg shadow-black/20 transition-colors duration-200 text-[11px] sm:text-[13px]"
        style={{
          writingMode: "vertical-rl",
          textOrientation: "mixed",
          padding: "14px 8px",
          borderRadius: "8px 0 0 8px",
          letterSpacing: "0.3px",
        }}
      >
        Free Consultation
      </span>
    </motion.a>
  );
}