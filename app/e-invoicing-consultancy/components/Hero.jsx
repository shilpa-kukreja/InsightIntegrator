"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, LayoutGrid } from "lucide-react";

const GOOGLE_SHEET_URL =
  "https://script.google.com/macros/s/AKfycbwBCzDk52TTLARNVL_6wxKylgv1aCuC88c_1NXpKUugzRvB5ZSaNdoUgUN1yUdedqyrPw/exec";

const COUNTRY_CODES = [
  { label: "🇦🇪 +971", value: "+971" },
  { label: "🇮🇳 +91", value: "+91" },
  { label: "🇸🇦 +966", value: "+966" },
  { label: "🇬🇧 +44", value: "+44" },
];

export default function HeroSection() {
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    countryCode: "+971",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Fires conversion events to GTM (dataLayer), GA4 (gtag), and Meta Pixel (fbq)
  const fireFormSubmitEvent = () => {
    if (typeof window === "undefined") return;

    // 1. Google Tag Manager (dataLayer)
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: "form_submission",
      form_name: "hero_book_free_demo",
    });

    // 2. Google Analytics 4 direct (if gtag is loaded)
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        form_name: "hero_book_free_demo",
      });
    }

    // 3. Meta / Facebook Pixel (if fbq is loaded)
    if (typeof window.fbq === "function") {
      window.fbq("track", "Lead", {
        content_name: "hero_book_free_demo",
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
      fireFormSubmitEvent();

      setSubmitted(true);
      setFormData({
        fullName: "",
        workEmail: "",
        countryCode: "+971",
        phone: "",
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
      id="hero"
      className="relative overflow-hidden bg-gray-50 py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle architectural grid & soft ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#4f2e8008_1px,transparent_1px),linear-gradient(to_bottom,#4f2e8008_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#4f2e80]/[0.05] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main 2-Column Hero Content */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Badge + Headline + Concise Subtext */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-start lg:col-span-7"
          >
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wider text-slate-700 uppercase shadow-2xs">
              <LayoutGrid size={14} className="text-[#4f2e80]" />
              <span>Free Consultation</span>
            </div>

            {/* Bold Two-Line Headline */}
            <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-[50px] lg:leading-[1.12]">
              UAE E-Invoicing Compliance{" "}
              <span className="text-[#4f2e80]">
                and Implementation Support
              </span>
            </h1>

            {/* Concise Supporting Copy */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Insight Integrators provides end-to-end compliance and technical
              implementation support to help businesses prepare their accounting
              systems and workflows for UAE e-invoicing requirements.
            </p>
          </motion.div>

          {/* Right Column: Book a Free Demo Form Card */}
          <motion.div
            id="hero-form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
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
                    Our e-invoicing specialist will contact you within one
                    business day. For a faster response, message us on WhatsApp.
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
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="hero-fullname"
                      className="block text-[11px] font-semibold text-slate-700"
                    >
                      Full name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="hero-fullname"
                      name="fullName"
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
                    />
                  </div>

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
                      className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#4f2e80] focus:ring-2 focus:ring-[#4f2e80]/15 focus:outline-none sm:text-sm"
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
                        className="border-r border-slate-200 bg-slate-50 px-2.5 py-2.5 text-xs text-slate-700 focus:outline-none"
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
                        className="w-full px-3 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:outline-none sm:text-sm"
                      />
                    </div>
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
                      href="tel:+971526806400"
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