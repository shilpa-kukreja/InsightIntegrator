"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Clock,
  ShieldCheck,
  PhoneCall,
} from "lucide-react";

const GOOGLE_SHEET_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEET_URL;

const DEMO_BENEFITS = [
  "A 15–30 minute call, not a sales pitch",
  "We confirm the phase and date that apply to you",
  "An honest view of what your ERP needs",
  "A clear, fixed-scope quote after the call",
];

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

export default function DemoBookingSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    workEmail: "",
    countryCode: "+971",
    phone: "",
    system: "Odoo",
    message: "",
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
        body: JSON.stringify({
          ...formData,
          notes: formData.message,
        }),
      });

      setSubmitted(true);
      setFormData({
        fullName: "",
        company: "",
        workEmail: "",
        countryCode: "+971",
        phone: "",
        system: "Odoo",
        message: "",
      });
    } catch (err) {
      console.error("Google Sheet submission error:", err);
      setErrorMsg("Something went wrong. Please try again or WhatsApp us.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="book-demo"
      aria-labelledby="demo-booking-heading"
      className="relative overflow-hidden bg-white py-8 sm:py-12"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Value Proposition & 4 Checklist Items */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#4f2e80]/15 bg-white px-3.5 py-1 text-xs font-semibold text-[#4f2e80] shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-[#4f2e80]" />
              <span>Get your free demo</span>
            </div>

            <h2
              id="demo-booking-heading"
              className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-[42px] lg:leading-[1.15]"
            >
              Get your ERP ready{" "}
              <span className="text-[#4f2e80]">before your deadline</span>
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Book a free call. We will confirm which phase applies to you, look
              at the system you invoice from today, and give you an honest view
              of the work involved.
            </p>

            <ul className="mt-6 space-y-3">
              {DEMO_BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 text-sm font-medium text-slate-800 sm:text-[15px]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#4f2e80]/12 text-[#4f2e80]">
                    <Check size={13} strokeWidth={2.75} />
                  </span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            {/* Subtle Reassurance Pill Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-500">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 font-medium text-slate-700 ring-1 ring-[#4f2e80]/12">
                <Clock size={13} className="text-[#4f2e80]" />
                15–30 min discovery call
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1.5 font-medium text-slate-700 ring-1 ring-[#4f2e80]/12">
                <ShieldCheck size={13} className="text-[#4f2e80]" />
                Fixed-scope clarity
              </span>
            </div>
          </motion.div>

          {/* Right Column: Book a Free Demo Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-6"
          >
            <div className="rounded-2xl border border-[#4f2e80]/15 bg-white p-6 shadow-xl shadow-[#4f2e80]/[0.08] sm:p-8">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">
                    Book a Free Demo
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                    We reply within one business day.
                  </p>
                </div>
                <span className="hidden rounded-full bg-[#4f2e80]/8 px-3 py-1 text-[11px] font-bold text-[#4f2e80] sm:inline-flex">
                  No Obligation
                </span>
              </div>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#4f2e80]/20 bg-[#faf8fd] p-6 text-center">
                  <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#4f2e80] text-white shadow-md shadow-[#4f2e80]/25">
                    <Check size={20} />
                  </div>
                  <h4 className="mt-3 text-base font-bold text-slate-900">
                    Free Demo Request Confirmed
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Thank you, {formData.fullName || "there"}. Our UAE
                    e-invoicing team will respond within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-semibold text-[#4f2e80] underline underline-offset-4 cursor-pointer"
                  >
                    Send another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-fullname"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Full name
                      </label>
                      <input
                        id="demo-fullname"
                        name="fullName"
                        type="text"
                        required
                        placeholder="Your name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-company"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Company
                      </label>
                      <input
                        id="demo-company"
                        name="company"
                        type="text"
                        required
                        placeholder="Company name"
                        value={formData.company}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="demo-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Work email
                      </label>
                      <input
                        id="demo-email"
                        name="workEmail"
                        type="email"
                        required
                        placeholder="you@company.ae"
                        value={formData.workEmail}
                        onChange={handleChange}
                        className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="demo-phone"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Phone
                      </label>
                      <div className="mt-1.5 flex overflow-hidden rounded-lg border border-slate-200 bg-white transition focus-within:border-[#4f2e80] focus-within:ring-2 focus-within:ring-[#4f2e80]/15">
                        <select
                          aria-label="Country code"
                          name="countryCode"
                          value={formData.countryCode}
                          onChange={handleChange}
                          className="border-r border-slate-200 bg-slate-50 px-2.5 py-2.5 text-xs text-slate-700 focus:outline-none"
                        >
                          {COUNTRY_CODES.map((code) => (
                            <option key={code.value} value={code.value}>
                              {code.label}
                            </option>
                          ))}
                        </select>
                        <input
                          id="demo-phone"
                          name="phone"
                          type="tel"
                          required
                          placeholder="50 123 4567"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-3 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-system"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Which system are you on today?
                    </label>
                    <select
                      id="demo-system"
                      name="system"
                      value={formData.system}
                      onChange={handleChange}
                      className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 transition focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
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
                      htmlFor="demo-message"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Message
                    </label>
                    <textarea
                      id="demo-message"
                      name="message"
                      rows={3}
                      placeholder="Optional. Your phase, whether you have an ASP, how you invoice today."
                      value={formData.message}
                      onChange={handleChange}
                      className="mt-1.5 w-full resize-none rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 transition focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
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
                    className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-[#4f2e80] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#4f2e80]/25 transition-all duration-200 hover:bg-[#3f2368] disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    <span>
                      {isSubmitting ? "Submitting..." : "Book My Free Demo"}
                    </span>
                    {!isSubmitting && (
                      <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[#4f2e80] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <ArrowUpRight size={12} />
                      </span>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-slate-500">
                    A 15–30 minute call. No obligation. We reply within 1
                    business day.
                  </p>

                  <p className="flex flex-wrap items-center justify-center gap-1 text-center text-[11px] font-medium text-slate-600">
                    <PhoneCall size={12} className="text-[#4f2e80]" />
                    <span>Or WhatsApp us on</span>
                    <a
                      href="https://wa.me/971585600903?text=Hello%20Insight%20Integrators,%20I%20would%20like%20to%20book%20a%20free%20demo."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#4f2e80] hover:underline"
                    >
                      +971 58 560 0903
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