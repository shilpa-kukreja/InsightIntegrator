"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ShieldCheck,
  FileCheck2,
  Building2,
  Sparkles,
} from "lucide-react";

const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzgWyH3kpGAIPs9Hpxkzm0BdJ1H4zHpQkKPy1yGgp8oZnMRxiYRIBfzWctrouyAfMrjZA/exec";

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
  "200+ Dedicated industry experts around the globe",
  "2,700+ companies engagements over the past decade"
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    if (!GOOGLE_SHEET_URL) {
      setErrorMsg("Form destination is not configured yet.");
      setIsSubmitting(false);
      return;
    }

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },
        body: JSON.stringify(formData),
      });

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

  const scrollToReadiness = () => {
    const el =
      document.getElementById("solutions") ||
      document.getElementById("services");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-gray-50 py-12 sm:py-12"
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
          <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-white px-4 py-1.5 text-xs font-semibold text-[#4f2e80] shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
            <span>Odoo 17 &amp; older, Dynamics 365 &amp; NetSuite</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[52px] lg:leading-[1.12]">
            UAE E-Invoicing,{" "}
            <span className="text-[#4f2e80]">Done Right</span>
          </h1>

          <p className="mt-2.5 text-base font-bold text-slate-800 sm:text-lg">
            From Your ERP to Your ASP
          </p>

          <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#4f2e80]/80 sm:text-sm">
            Packages from AED 8,000
          </p>
        </motion.div>

        {/* Main 2-Column Hero Content */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Diagram Card + Copy + CTAs + Trust Bullets */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col space-y-6 lg:col-span-7"
          >
            {/* ERP -> ASP -> UAE E-Invoice Architecture Visual */}
            <div className="relative overflow-hidden rounded-2xl border border-[#4f2e80]/12 bg-white p-5 shadow-xl shadow-[#4f2e80]/[0.06] sm:p-6">
              <div className="grid grid-cols-1 items-center gap-5 sm:grid-cols-12">
                {/* Left ERP Mini Cards */}
                <div className="space-y-2.5 sm:col-span-4">
                  <div className="rounded-xl border border-slate-100 bg-slate-50/90 p-2.5 shadow-2xs">
                    <div className="mb-1.5 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
                      <span className="h-1.5 w-8 rounded-full bg-slate-300" />
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
                      <span>ERP Ledger</span>
                      <span className="rounded bg-[#4f2e80]/10 px-1.5 py-0.5 text-[10px] text-[#4f2e80]">
                        XML / PINT
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/90 p-2.5 shadow-2xs">
                    <div className="mb-1.5 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-emerald-500" />
                      <span className="h-1.5 w-10 rounded-full bg-slate-300" />
                    </div>
                    <div className="flex items-center justify-between text-[11px] font-semibold text-slate-700">
                      <span>Tax Validation</span>
                      <span className="text-[10px] text-emerald-700">TRN Ready</span>
                    </div>
                  </div>

                  <div className="rounded-xl border border-slate-100 bg-slate-50/90 p-2.5 shadow-2xs">
                    <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-700">
                      <Building2 size={14} className="text-[#4f2e80]" />
                      <span>Accredited ASP</span>
                    </div>
                  </div>
                </div>

                {/* Center Connector Hub */}
                <div className="flex items-center justify-center sm:col-span-3">
                  <div className="relative flex flex-col items-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#4f2e80] text-white shadow-lg shadow-[#4f2e80]/30 ring-4 ring-[#4f2e80]/15">
                      <ShieldCheck size={26} />
                    </div>
                    <span className="mt-2 rounded-full bg-[#4f2e80]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#4f2e80]">
                      ASP Bridge
                    </span>
                  </div>
                </div>

                {/* Right Compliant E-Invoice Preview */}
                <div className="relative sm:col-span-5">
                  {/* UAE Accent Badge */}
                  <div
                    aria-hidden="true"
                    className="absolute -top-3 -right-2 z-10 flex h-9 w-9 overflow-hidden rounded-full border-2 border-white shadow-md"
                    title="UAE E-Invoicing"
                  >
                    <div className="w-1/4 bg-red-600" />
                    <div className="flex w-3/4 flex-col">
                      <div className="h-1/3 bg-emerald-600" />
                      <div className="h-1/3 bg-white" />
                      <div className="h-1/3 bg-slate-900" />
                    </div>
                  </div>

                  <div className="rounded-xl border border-[#4f2e80]/15 bg-gradient-to-br from-white to-[#f8f5fc] p-3.5 shadow-md">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                      <div className="flex items-center gap-1.5">
                        <FileCheck2 size={15} className="text-[#4f2e80]" />
                        <span className="text-xs font-bold text-slate-800">
                          TAX E-INVOICE
                        </span>
                      </div>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                        Cleared
                      </span>
                    </div>

                    <div className="mt-2.5 space-y-1.5 text-[11px] text-slate-600">
                      <div className="flex justify-between">
                        <span>Standard</span>
                        <span className="font-semibold text-slate-800">Peppol PINT AE</span>
                      </div>
                      <div className="flex justify-between">
                        <span>VAT (5%)</span>
                        <span className="font-semibold text-[#4f2e80]">Verified</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between border-t border-dashed border-slate-200 pt-2">
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#4f2e80]">
                          <Sparkles size={11} /> Zero Billing Disruption
                        </span>
                        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white">
                          <Check size={12} />
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Value Proposition Paragraph */}
            <p className="text-sm leading-relaxed text-slate-600 sm:text-[15px]">
              The UAE is moving to mandatory e-invoicing. We make your{" "}
              <strong className="font-semibold text-slate-900">
                Odoo, Dynamics 365 or NetSuite
              </strong>{" "}
              system issue and clear compliant e-invoices through your
              accredited ASP — ready before your deadline, with no disruption to
              how you bill today.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col items-start gap-3">
              <a
                href="https://wa.me/971526806400?text=Hello%20Insight%20Integrators,%20I%20would%20like%20to%20discuss%20UAE%20E-Invoicing."
                Contact Information
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3 rounded-full bg-[#4f2e80] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#4f2e80]/25 transition-all duration-200 hover:bg-[#3f2368]"
              >
                <span>Chat With Us on WhatsApp</span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={14} />
                </span>
              </a>

              <button
                type="button"
                onClick={scrollToReadiness}
                className="group inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-all duration-200 hover:border-[#4f2e80]/40 hover:text-[#4f2e80] cursor-pointer"
              >
                <span>Get My Free E-Invoicing Readiness Check</span>
                <span className="grid h-6 w-6 place-items-center rounded-full bg-[#4f2e80] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight size={14} />
                </span>
              </button>
            </div>

            {/* 2x2 Trust Checklist */}
            <div className="grid grid-cols-1 gap-x-6 gap-y-2 pt-1 sm:grid-cols-2">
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
          </motion.div>

          {/* Right Column: Book a Free Demo Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-[#4f2e80]/12 bg-white p-6 shadow-xl shadow-[#4f2e80]/[0.08] sm:p-7">
              <h2 className="text-lg font-bold text-slate-900 sm:text-xl">
                Book a Free Demo
              </h2>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                See compliant e-invoicing running in your own ERP, through your
                ASP.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#4f2e80]/20 bg-[#4f2e80]/5 p-5 text-center">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-[#4f2e80] text-white">
                    <Check size={20} />
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">
                    Demo Request Received
                  </h3>
                  <p className="mt-1 text-xs text-slate-600">
                    Our UAE e-invoicing specialists will reach out within 1
                    business day.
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
                        required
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
                        Company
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
                        Work email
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
                        Mobile / WhatsApp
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