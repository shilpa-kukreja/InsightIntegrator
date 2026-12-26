"use client";

import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ArrowRight,
  Calendar,
  ChevronDown,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ContactPopup from "../../components/landingcomponents/ContactPopup";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";


const WHATSAPP_DEMO_URL =
  "https://wa.me/971526806400?text=Hello%2C%20I%27m%20interested%20in%20your%20UAE%20E-Invoicing.%20Please%20share%20your%20pricing%20plans%20and%20subscription%20details.%20With%20the%20compliance%20deadline%20approaching%2C%20I%27d%20appreciate%20a%20quick%20response.";

const COMPANY_LINKS = [
  { name: "About Us", href: "https://insightintegrators.ae/about" },
  { name: "Services", href: "https://insightintegrators.ae/services" },
  { name: "Contact Us", href: "https://insightintegrators.ae/contact" },
];

const DEADLINE_TIMESTAMP = new Date("2027-03-31T23:59:59+04:00").getTime();

function getTimeLeft() {
  const diff = Math.max(0, DEADLINE_TIMESTAMP - Date.now());
  return {
    days: String(Math.floor(diff / (1000 * 60 * 60 * 24))).padStart(2, "0"),
    hrs: String(Math.floor((diff / (1000 * 60 * 60)) % 24)).padStart(2, "0"),
    min: String(Math.floor((diff / (1000 * 60)) % 60)).padStart(2, "0"),
    sec: String(Math.floor((diff / 1000) % 60)).padStart(2, "0"),
  };
}

function FlipDigitTile({ value, label }) {
  return (
    <div className="flex w-11 flex-col overflow-hidden rounded-md border border-[#4f2e80]/25 bg-white text-center shadow-sm sm:w-12">
      <div
        className="relative h-6 overflow-hidden bg-white text-xs font-extrabold tabular-nums text-[#1d1033] sm:h-7 sm:text-sm"
        style={{ perspective: "260px" }}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span
            key={value}
            initial={{ rotateX: -82, y: -4, opacity: 0.35 }}
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            exit={{ rotateX: 82, y: 4, opacity: 0.25 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "50% 50%", backfaceVisibility: "hidden" }}
            className="relative z-10 flex h-full w-full items-center justify-center"
          >
            {value}
          </motion.span>
        </AnimatePresence>

        {/* Scoreboard hinge crease & subtle top-flap shading */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-slate-100/50 to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-[1.5px] -translate-y-1/2 bg-[#4f2e80]/20"
        />
      </div>
      <div className="bg-[#f4effc] py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#4f2e80]">
        {label}
      </div>
    </div>
  );
}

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
  const [isCompanyOpenDesktop, setIsCompanyOpenDesktop] = useState(false);
  const [isCompanyOpenMobile, setIsCompanyOpenMobile] = useState(false);
  const companyRef = useRef(null);
  const [timeLeft, setTimeLeft] = useState({
    days: "00",
    hrs: "00",
    min: "00",
    sec: "00",
  });

  /* ---------- live deadline countdown ---------- */
  useEffect(() => {
    setTimeLeft(getTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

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

  /* ---------- close desktop dropdown on outside click ---------- */
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (companyRef.current && !companyRef.current.contains(e.target)) {
        setIsCompanyOpenDesktop(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  /* ---------- close on ESC ---------- */
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setIsCompanyOpenDesktop(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
    setIsCompanyOpenMobile(false);
  };

  // Updated E-Invoicing Navigation Links
  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Solutions", href: "#solutions" },
    { name: "Scope", href: "#scope" },
    { name: "How It Works", href: "#how-it-works" },
    // { name: "FAQ", href: "#faq" },
    { name: "Visit Website", href: "#company", hasDropdown: true },
  ];

  const timerTiles = [
    { label: "days", value: timeLeft.days },
    { label: "hrs", value: timeLeft.hrs },
    { label: "min", value: timeLeft.min },
    { label: "sec", value: timeLeft.sec },
  ];

  return (
    <>
      {/* ===================== Sticky Header + Countdown Bar ===================== */}
      <div className="sticky top-0 z-50 overflow-visible">
        {/* Main Header (above countdown strip so dropdown never clips behind it) */}
        <header
          className={`relative z-30 overflow-visible transition-all duration-300 ${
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
                      src="/logo/Logo.png"
                      alt="Insights Integrators"
                      className="w-32"
                    />
                  </div>
                </Link>
              </motion.div>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-8">
                <div className="flex items-center gap-6">
                  {navLinks.map((link) =>
                    link.hasDropdown ? (
                      <div
                        key={link.name}
                        ref={companyRef}
                        className="relative"
                        onMouseEnter={() => setIsCompanyOpenDesktop(true)}
                        onMouseLeave={() => setIsCompanyOpenDesktop(false)}
                      >
                        <button
                          type="button"
                          aria-expanded={isCompanyOpenDesktop}
                          aria-haspopup="menu"
                          onClick={() =>
                            setIsCompanyOpenDesktop((prev) => !prev)
                          }
                          className="text-gray-700 hover:text-[#4f2e80] font-semibold text-[15px] transition-colors duration-200 relative group inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>{link.name}</span>
                          <ChevronDown
                            size={15}
                            className={`transition-transform duration-200 ${
                              isCompanyOpenDesktop ? "rotate-180" : ""
                            }`}
                          />
                          <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-[#4f2e80] group-hover:w-full transition-all duration-300 rounded-full" />
                        </button>

                        <AnimatePresence>
                          {isCompanyOpenDesktop && (
                            <motion.div
                              role="menu"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.18 }}
                              className="absolute left-0 top-full pt-2 w-48 z-[70]"
                            >
                              <div className="rounded-xl border border-[#4f2e80]/12 bg-white py-2 shadow-xl shadow-[#4f2e80]/10">
                                {COMPANY_LINKS.map((item) => (
                                  <a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    role="menuitem"
                                    onClick={() =>
                                      setIsCompanyOpenDesktop(false)
                                    }
                                    className="flex items-center justify-between px-4 py-2.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-[#4f2e80]/5 hover:text-[#4f2e80]"
                                  >
                                    <span>{item.name}</span>
                                    <ArrowRight
                                      size={13}
                                      className="opacity-60"
                                    />
                                  </a>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <a
                        key={link.name}
                        href={link.href}
                        className="text-gray-700 hover:text-[#4f2e80] font-semibold text-[15px] transition-colors duration-200 relative group"
                      >
                        {link.name}
                        <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-[#4f2e80] group-hover:w-full transition-all duration-300 rounded-full" />
                      </a>
                    )
                  )}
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

              {/* Mobile Right Actions: CTA + Hamburger */}
              <div className="flex items-center gap-3 lg:hidden">
                {/* Mobile CTA: Book a Consultation */}
                <motion.a
                  href={WHATSAPP_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  whileTap={{ scale: 0.96 }}
                  className="inline-flex items-center gap-1 bg-[#4f2e80] hover:bg-[#3f2368] text-white px-3.5 py-2 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-300 shadow-md shadow-[#4f2e80]/25 cursor-pointer whitespace-nowrap"
                >
                  {/* <FaWhatsapp size={14} className="text-white/90" /> */}
                                    <span>Free Appointment</span>
                </motion.a>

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
          </div>
        </header>

        {/* Static Countdown Timer Strip (Stays pinned with Navbar on scroll) */}
        <div
          role="region"
          aria-label="UAE E-Invoicing Deadline Countdown"
          className="relative z-10 overflow-hidden border-y border-white/10 bg-[#4f2e80] text-white shadow-md"
        >
          <div className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-5 gap-y-2 px-3 py-2 sm:px-6 lg:px-8">
            <p className="text-center text-xs font-semibold tracking-tight text-white/95 sm:text-sm">
              NO E-INVOICING by 31 March?{" "}
              <span className="font-extrabold text-white">
                Up to AED 50,000 fine
              </span>
            </p>

            {/* Split-Tile Scoreboard Countdown */}
            <div className="flex items-center gap-1.5" aria-live="off">
              {timerTiles.map((tile) => (
                <FlipDigitTile
                  key={tile.label}
                  label={tile.label}
                  value={tile.value}
                />
              ))}
            </div>

            <a
              href={WHATSAPP_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#4f2e80] shadow-sm transition-all duration-200 hover:bg-[#f5f0fc]"
            >
              <span>WhatsApp Us</span>
              <ArrowRight
                size={13}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>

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
              transition={{
                type: "spring",
                stiffness: 300,
                damping: 32,
                mass: 0.9,
              }}
              className="absolute top-0 right-0 flex h-full w-[86%] max-w-[380px] flex-col bg-white shadow-[-24px_0_70px_-20px_rgba(79,46,128,0.45)]"
            >
              {/* Top accent line */}
              <div className="h-1 w-full bg-gradient-to-r from-[#4f2e80] via-[#8b6cc4] to-[#4f2e80]" />

              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                <Link href="/" onClick={closeMenu} className="flex items-center">
                  <img
                    src="/logo/Logo.png"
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
                  {navLinks.map((link, i) =>
                    link.hasDropdown ? (
                      <motion.div key={link.name} variants={itemVariants}>
                        <button
                          type="button"
                          aria-expanded={isCompanyOpenMobile}
                          onClick={() =>
                            setIsCompanyOpenMobile((prev) => !prev)
                          }
                          className="group flex w-full items-center justify-between rounded-xl px-3 py-3.5 text-[15px] font-semibold text-gray-700 transition-colors duration-200 hover:bg-[#4f2e80]/5 hover:text-[#4f2e80] cursor-pointer"
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-[11px] font-bold tabular-nums text-gray-300 transition-colors duration-200 group-hover:text-[#4f2e80]/60">
                              0{i + 1}
                            </span>
                            {link.name}
                          </span>
                          <ChevronDown
                            size={16}
                            className={`text-[#4f2e80] transition-transform duration-200 ${
                              isCompanyOpenMobile ? "rotate-180" : ""
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isCompanyOpenMobile && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden pl-9 pr-2"
                            >
                              <div className="my-1 space-y-1 border-l-2 border-[#4f2e80]/20 pl-3">
                                {COMPANY_LINKS.map((item) => (
                                  <a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={closeMenu}
                                    className="flex items-center justify-between rounded-lg px-2.5 py-2.5 text-sm font-medium text-gray-600 transition-colors hover:bg-[#4f2e80]/5 hover:text-[#4f2e80]"
                                  >
                                    <span>{item.name}</span>
                                    <ArrowRight size={14} />
                                  </a>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ) : (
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
                    )
                  )}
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
                    Meydan Grandstand, Nad Al Sheba Dubai, United Arab Emirates
                  </div>
                </motion.div>
              </motion.nav>

              {/* Sticky Footer CTA: Book a Demo */}
              <div className="border-t border-gray-100 bg-white px-6 py-5">
                <motion.a
                  href={WHATSAPP_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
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
                </motion.a>

                <p className="mt-3 text-center text-[11px] tracking-wide text-gray-400">
                  UAE E-Invoicing &amp; compliance advisory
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