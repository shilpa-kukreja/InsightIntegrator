"use client";

import { Phone, Mail, MapPin, Menu, X, ArrowRight, Calendar } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactPopup from "../../components/landingcomponents/ContactPopup";
import Link from "next/link";

const WHATSAPP_DEMO_URL =
  "https://wa.me/971526806400?text=Hello%20Insight%20Integrators,%20I%20would%20like%20to%20book%20a%20UAE%20E-Invoicing%20demo.";

/* ---------- animation variants for the sidebar links ---------- */
const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: 28 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  /* ---------- sticky header shadow on scroll ---------- */
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ---------- lock body scroll while sidebar is open ---------- */
  useEffect(() => {
    if (!isMenuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isMenuOpen]);

  /* ---------- close on ESC ---------- */
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  const handleBookDemoClick = () => {
    closeMenu();
    window.open(WHATSAPP_DEMO_URL, "_blank", "noopener,noreferrer");
  };

  // Updated E-Invoicing Navigation Links
  const navLinks = [
    { name: "Industries", href: "#industries" },
    { name: "Solutions", href: "#solutions" },
    { name: "Services", href: "#services" },
    { name: "Learning Centre", href: "#learning-centre" },
    { name: "Company", href: "#company" },
  ];

  return (
    <>
      {/* ===================== Main Header ===================== */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-2xl shadow-[#4f2e80]/5 border-b border-gray-100"
            : "bg-white shadow-lg"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <Link href="/" className="flex items-center gap-3">
                <div>
                  <img
                    src="/landingimages/image/logos.png"
                    alt="Insights Integrators"
                    className="w-32"
                  />
                </div>
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <div className="flex items-center gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-gray-700 hover:text-[#4f2e80] font-semibold text-[15px] transition-colors duration-200 relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-[#4f2e80] group-hover:w-full transition-all duration-300 rounded-full" />
                  </a>
                ))}
              </div>

              {/* Desktop CTA Button: Book a Demo */}
              <motion.a
                href={WHATSAPP_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="relative group overflow-hidden bg-[#4f2e80] hover:bg-[#3f2368] text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 flex items-center gap-2.5 shadow-lg shadow-[#4f2e80]/30 cursor-pointer"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <Calendar size={16} className="relative z-10 text-white/90" />
                <span className="relative z-10">Book a Demo</span>
                <ArrowRight
                  size={15}
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </motion.a>
            </nav>

            {/* Mobile Menu Button */}
            <motion.button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              whileTap={{ scale: 0.92 }}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              className="lg:hidden relative grid h-11 w-11 place-items-center rounded-xl text-gray-800 transition-colors duration-200 hover:bg-[#4f2e80]/5 hover:text-[#4f2e80]"
            >
              <Menu size={26} />
            </motion.button>
          </div>
        </div>
      </header>

      {/* ===================== Mobile Sidebar Drawer ===================== */}
      <AnimatePresence>
        {isMenuOpen && (
          <div className="fixed inset-0 z-[100] lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              onClick={closeMenu}
              className="absolute inset-0 bg-[#1a0f2b]/50 backdrop-blur-sm"
            />

            {/* Sliding Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32, mass: 0.9 }}
              className="absolute top-0 right-0 flex h-full w-[86%] max-w-[380px] flex-col bg-white shadow-[-24px_0_70px_-20px_rgba(79,46,128,0.45)]"
            >
              {/* Top accent line */}
              <div className="h-1 w-full bg-gradient-to-r from-[#4f2e80] via-[#8b6cc4] to-[#4f2e80]" />

              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <Link href="/" onClick={closeMenu} className="flex items-center">
                  <img
                    src="/landingimages/image/logos.png"
                    alt="Insights Integrators"
                    className="w-28"
                  />
                </Link>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                  className="group grid h-10 w-10 place-items-center rounded-full bg-gray-50 text-gray-500 transition-colors duration-300 hover:bg-[#4f2e80] hover:text-white"
                >
                  <X
                    size={20}
                    className="transition-transform duration-300 group-hover:rotate-90"
                  />
                </button>
              </div>

              {/* Scrollable Nav */}
              <motion.nav
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="flex-1 overflow-y-auto px-5 py-6"
              >
                <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.22em] text-gray-400">
                  Navigation
                </p>

                <div className="space-y-1">
                  {navLinks.map((link, i) => (
                    <motion.a
                      key={link.name}
                      href={link.href}
                      onClick={closeMenu}
                      variants={itemVariants}
                      className="group flex items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold text-gray-700 transition-colors duration-200 hover:bg-[#4f2e80]/5 hover:text-[#4f2e80]"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-[11px] font-bold tabular-nums text-gray-300 transition-colors duration-200 group-hover:text-[#4f2e80]/60">
                          0{i + 1}
                        </span>
                        {link.name}
                      </span>
                      <ArrowRight
                        size={16}
                        className="-translate-x-2 text-[#4f2e80] opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                      />
                    </motion.a>
                  ))}
                </div>

                {/* Contact Info Card */}
                <motion.div
                  variants={itemVariants}
                  className="mt-8 rounded-2xl border border-[#4f2e80]/10 bg-gradient-to-br from-[#4f2e80]/[0.06] to-transparent p-5"
                >
                  <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#4f2e80]/70">
                    Get in touch
                  </p>

                  <a
                    href="tel:+971526806400"
                    className="mb-3 flex items-center gap-3 text-sm font-medium text-gray-700 transition-colors hover:text-[#4f2e80]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-[#4f2e80] shadow-sm">
                      <Phone size={16} />
                    </span>
                    +971 52 680 6400
                  </a>

                  <a
                    href="mailto:info@insightintegrators.com"
                    className="mb-3 flex items-center gap-3 text-sm font-medium text-gray-700 transition-colors hover:text-[#4f2e80]"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-[#4f2e80] shadow-sm">
                      <Mail size={16} />
                    </span>
                    info@insightintegrators.com
                  </a>

                  <div className="flex items-center gap-3 text-sm font-medium text-gray-700">
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-white text-[#4f2e80] shadow-sm">
                      <MapPin size={16} />
                    </span>
                    Dubai, UAE
                  </div>
                </motion.div>
              </motion.nav>

              {/* Sticky Footer CTA: Book a Demo */}
              <div className="border-t border-gray-100 bg-white px-6 py-5">
                <motion.button
                  type="button"
                  onClick={handleBookDemoClick}
                  whileTap={{ scale: 0.97 }}
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-[#4f2e80] px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#4f2e80]/25 cursor-pointer"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                  <Calendar size={18} className="relative z-10" />
                  <span className="relative z-10">Book a Demo</span>
                  <ArrowRight
                    size={18}
                    className="relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </motion.button>

                <p className="mt-3 text-center text-[11px] tracking-wide text-gray-400">
                  UAE E-Invoicing & compliance advisory
                </p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      {/* Demo / Contact Popup */}
      {open && <ContactPopup onClose={() => setOpen(false)} />}
    </>
  );
}