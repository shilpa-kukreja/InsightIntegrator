"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbzgWyH3kpGAIPs9Hpxkzm0BdJ1H4zHpQkKPy1yGgp8oZnMRxiYRIBfzWctrouyAfMrjZA/exec";

const ERP_OPTIONS = [
  "Odoo",
  "Microsoft Dynamics 365",
  "Oracle NetSuite",
  "SAP",
  "Zoho / Tally / Other ERP",
];

const COUNTRY_CODES = [
  { label: "🇦🇪 +971", value: "+971" },
  { label: "🇮🇳 +91", value: "+91" },
  { label: "🇸🇦 +966", value: "+966" },
  { label: "🇬🇧 +44", value: "+44" },
];

const TRUST_PILLS = [
  "Works with your accredited ASP",
  "Odoo 17 & older, Dynamics 365 & NetSuite",
  "Peppol PINT AE ready",
  "Compliant before your deadline",
];

export default function HeroSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    workEmail: "",
    countryCode: "+971",
    phone: "",
    system: "Odoo",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Fires conversion events to GTM (dataLayer), GA4 (gtag), and Meta Pixel (fbq)
  const fireFormSubmitEvent = (erpSystem) => {
    if (typeof window === "undefined") return;

    // 1. Google Tag Manager (dataLayer)
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "form_submission",
      form_name: "hero_book_free_demo",
      erp_system: erpSystem,
    });

    // 2. Google Analytics 4 direct (if gtag is loaded)
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        form_name: "hero_book_free_demo",
        erp_system: erpSystem,
      });
    }

    // 3. Meta / Facebook Pixel (if fbq is loaded)
    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_name: "hero_book_free_demo",
        erp_system: erpSystem,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    if (!GOOGLE_SHEET_URL) {
      setErrorMsg("Form destination is not configured yet.");
      setIsSubmitting(false);
      return;
    }

    const selectedSystem = formData.system;

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(formData),
      });

      // Fire tracking event after successful submission
      fireFormSubmitEvent(selectedSystem);

      setSubmitted(true);
      setFormData({
        fullName: "",
        company: "",
        workEmail: "",
        countryCode: "+971",
        phone: "",
        system: "Odoo",
        notes: "",
      });
    } catch (err) {
      console.error("Google Sheet submission error:", err);
      setErrorMsg("Something went wrong. Please try again or WhatsApp us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const scrollToForm = () => {
    const el =
      document.getElementById("book-demo") ||
      document.getElementById("hero-form");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gray-50 py-12 sm:py-8"
    >
      {/* Subtle architectural grid & soft violet/mint blocks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#4f2e8008_1px,transparent_1px),linear-gradient(to_bottom,#4f2e8008_1px,transparent_1px)] bg-[size:48px_48px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Centered Eyebrow & Headline */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-3xl text-center"
        >
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
            UAE E-Invoicing,{" "}
            <span className="text-[#4f2e80]">Done Right</span>
          </h1>

          <p className="mt-2.5 text-base font-bold text-slate-800 sm:text-lg">
            From Your Accounting System to Your ASP
          </p>
        </motion.div>

        {/* Main 2-Column Hero Content */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Image Card + Copy + CTAs + Trust Bullets */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col space-y-6 lg:col-span-7"
          >
            {/* Hero Image Container */}
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#4f2e80]/12 bg-white shadow-xl shadow-[#4f2e80]/[0.06] sm:h-[235px]">
              <img
                src="/e-invoicing/hero.png"
                alt="UAE E-Invoicing ERP to ASP workflow"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Restored Value Proposition Paragraph */}
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              The UAE is moving to mandatory e-invoicing. We make your Odoo,
              Dynamics 365 or NetSuite system issue and clear compliant
              e-invoices through your accredited ASP — ready before your
              deadline, with no disruption to how you bill today.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={scrollToForm}
                className="group inline-flex items-center gap-3 rounded-full bg-[#4f2e80] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#4f2e80]/25 transition-all duration-200 hover:bg-[#3f2368] cursor-pointer"
              >
                <span>Book a Free Demo</span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={14} />
                </span>
              </button>

              <a
                href="https://wa.me/971526806400?text=Hello%2C%20I%27m%20interested%20in%20your%20UAE%20E-Invoicing.%20Please%20share%20your%20pricing%20plans%20and%20subscription%20details.%20With%20the%20compliance%20deadline%20approaching%2C%20I%27d%20appreciate%20a%20quick%20response."
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-200 hover:border-[#4f2e80]/40 hover:text-[#4f2e80]"
              >
                <span>WhatsApp Us</span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#4f2e80] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={14} />
                </span>
              </a>
            </div>

            {/* Subtle Divider + 2x2 Trust Checklist */}
            <div className="border-t border-slate-200/80 pt-5">
              <div className="grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                {TRUST_PILLS.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-[13px]"
                  >
                    <Check
                      size={15}
                      className="shrink-0 text-[#4f2e80]"
                      strokeWidth={2.5}
                    />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Book a Free Demo Form Card */}
          <motion.div
            id="hero-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#4f2e80]/12 bg-white p-6 shadow-xl shadow-[#4f2e80]/[0.08] sm:p-7">
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                Book a Free Demo
              </h2>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#4f2e80]/20 bg-[#4f2e80]/5 p-5 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#4f2e80] text-white">
                    <Check size={20} />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    Thank you.
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Our e-invoicing specialist will contact you within one business day. For a faster response, message us on WhatsApp.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-[#4f2e80] underline underline-offset-4 cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="hero-fullname"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Full name
                      </label>
                      <input
                        id="hero-fullname"
                        name="fullName"
                        type="text"
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-company"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Company <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="hero-company"
                        name="company"
                        type="text"
                        required
                        placeholder="Company name"
                        value={formData.company}
                        onChange={handleChange}
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="hero-email"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Work email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="hero-email"
                        name="workEmail"
                        type="email"
                        required
                        placeholder="you@company.ae"
                        value={formData.workEmail}
                        onChange={handleChange}
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="hero-phone"
                        className="block text-[11px] font-semibold text-slate-700"
                      >
                        Mobile / WhatsApp <span className="text-red-500">*</span>
                      </label>
                      <div className="mt-1 flex overflow-hidden rounded-lg border border-slate-200 bg-white focus-within:border-[#4f2e80] focus-within:ring-2 focus-within:ring-[#4f2e80]/15">
                        <select
                          aria-label="Country code"
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="border-r border-slate-200 bg-slate-50 px-2 py-2 text-xs text-slate-700 focus:outline-none"
                        >
                          {COUNTRY_CODES.map((code) => (
                            <option key={code.value} value={code.value}>
                              {code.label}
                            </option>
                          ))}
                        </select>
                        <input
                          id="hero-phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="50 123 4567"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-2.5 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-system"
                      className="block text-[11px] font-semibold text-slate-700"
                    >
                      Which system are you on today?
                    </label>
                    <select
                      id="hero-system"
                      name="system"
                      value={formData.system}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
                    >
                      {ERP_OPTIONS.map((erp) => (
                        <option key={erp} value={erp}>
                          {erp}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="hero-notes"
                      className="block text-[11px] font-semibold text-slate-700"
                    >
                      Anything we should know?
                    </label>
                    <textarea
                      id="hero-notes"
                      name="notes"
                      rows={3}
                      placeholder="Optional. Your phase, whether you have an ASP, how you invoice today."
                      value={formData.notes}
                      onChange={handleChange}
                      className="mt-1 w-full resize-none rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-center text-xs font-medium text-red-600">
                      {errorMsg}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group mt-1 flex w-full items-center justify-center gap-2.5 rounded-full bg-[#4f2e80] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#4f2e80]/25 transition-all duration-200 hover:bg-[#3f2368] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {isSubmitting ? "Submitting..." : "Book My Free Demo"}
                    </span>
                    {!isSubmitting && (
                      <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={14} />
                      </span>
                    )}
                  </button>

                  <p className="pt-1 text-center text-[11px] text-slate-500">
                    A 15–30 minute call. No obligation. We reply within 1
                    business day.
                  </p>
                  <p className="text-center text-[11px] font-medium text-slate-600">
                    Prefer to talk now? WhatsApp us or call{" "}
                    <a
                      href="tel:+971585600903"
                      className="font-semibold text-[#4f2e80] hover:underline"
                    >
                      +971526806400
                    </a>
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}