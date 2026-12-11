"use client";

import { useState } from "react";
import HeroSection from "../components/landingcomponents/HeroSection";
import AboutUs from "../components/landingcomponents/About-us";
import ProblemAwarenessSection from "../components/landingcomponents/Problemawarenesssection";
import CoreServicesSection from "../components/landingcomponents/CoreServices";
import TrustSection from "../components/landingcomponents/Insight";
import EngagementProcessSection from "../components/landingcomponents/EngagementProcess";
import LeadMagnetSection from "../components/landingcomponents/LeadMagnet";
import ContactPopup from "../components/landingcomponents/ContactPopup";
import ReviewsSection from "../components/landingcomponents/ReviewsSection";
import Footer from "../components/landingcomponents/Footer";

// Import the new packages component
import Header from "../components/AML/Header";
import AnnouncementBar from "../components/AML/AnnouncementBar";
import AMLCompliancePackages from "../components/AML/AMLCompliancePackages";
import AMLServices from "../components/AML/AMLServices";
import DNFBPCategories from "../components/AML/DNFBPCategories"
import WhyDNFBPCompliance from "../components/AML/WhyDNFBPCompliance"
import DNFBPCTA from "../components/AML/DNFBPCTA";
import AMLTypesSolutions from "../components/AML/AMLTypesSolutions";
import UAERegulations from "../components/AML/UAERegulations"
import WhyChooseUs from "../components/AML/WhyChooseUs";
import Testimonials from "../components/AML/Testimonials";
import ConsultationCTA from "../components/AML/ConsultationCTA";
import FAQSection from "../components/AML/FAQSection";

// HeroBanner related imports
import { Phone, CheckCircle, Users, Calendar, MessageSquare, Check } from "lucide-react";
import { motion } from "framer-motion";
import { useRouter } from 'next/navigation';

/* ---------- reusable WhatsApp icon ---------- */
const WhatsAppIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
  </svg>
);

export default function HomePage() {
  // ==================== HERO BANNER STATE & LOGIC ====================
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    phone: "",
  });

  const [isHeroPopupOpen, setIsHeroPopupOpen] = useState(false);
  const router = useRouter();

  const GOOGLE_SHEET_URL =
    "https://script.google.com/macros/s/AKfycbzsJeIe--DM387zz9oK4tX9HoeWW5q7SOUArXb20ktOGS-PACKrO2-huZCZlZObMB0A/exec";

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const finalData = {
      ...formData,
    };

    try {
      await fetch(GOOGLE_SHEET_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(finalData),
      });

      try {
        localStorage.setItem(
          'consultFormData',
          JSON.stringify({
            ...finalData,
            formType: 'hero-banner',
          })
        );
      } catch (storageErr) {
        console.error('localStorage save error:', storageErr);
      }

      setIsSubmitted(true);

      setFormData({
        fullName: "",
        companyName: "",
        phone: "",
      });

      setTimeout(() => {
        setIsSubmitted(false);
        setIsLoading(false);
        router.push('/thankyou');
      }, 1500);

    } catch (error) {
      console.error("Fetch error:", error);
      alert("Something went wrong");
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  // WhatsApp configuration for the left box button
  const whatsappNumber = "971526806400";
  const whatsappMessage = encodeURIComponent("Hi I am looking for AML services");
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  // ==================== SCROLL TO HERO FORM ====================
  const scrollToConsultationForm = () => {
    const el = document.getElementById("consultation-form");
    if (!el) return;

    // Smooth-scroll the hero form into view (centered)
    el.scrollIntoView({ behavior: "smooth", block: "center" });

    // Focus the Full Name input after the scroll settles
    setTimeout(() => {
      const input = el.querySelector('input[name="fullName"]');
      if (input) {
        input.focus({ preventScroll: true });
      }
    }, 700);
  };

  // ==================== PAGE RENDER ====================
  return (
    <>
         {/* Sticky Announcement + Header */}
    <div className="sticky top-0 z-50 w-full">
        <AnnouncementBar />
        <Header />
    </div>


      {/* ==================== HERO BANNER ==================== */}
      <section
        className="relative flex items-center bg-cover bg-center bg-no-repeat py-6 md:py-12"
        style={{ backgroundImage: "url('/aml/bg.png')" }}
      >
        <div className="absolute inset-0 bg-black/20 pointer-events-none" />

        <div className="relative w-full">
          <div className="max-w-[1480px] mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">

              {/* Left Content - 7 columns */}
              <div className="lg:col-span-7 space-y-8">
                {isHeroPopupOpen && <ContactPopup onClose={() => setIsHeroPopupOpen(false)} />}

                <div className="bg-[#2a1247]/60 backdrop-blur-md border border-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl text-white">
                  <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold leading-tight mb-5 sm:mb-6 tracking-tight">
                    Expert AML (Anti Money Laundering) Compliance Services <span className="text-[#9d7dff]">in Dubai, UAE</span>
                  </h1>

                  <p className="text-gray-200 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8">
                    Ignoring AML rules can cost your business fines, frozen accounts, and credibility. At Insight Integrators, we make AML compliance simple for you.
                  </p>

                  <ul className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                    <li className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#4f2e80] flex items-center justify-center mt-0.5">
                        <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                      </div>
                      <span className="text-gray-200 text-sm sm:text-[15px] lg:text-base">Meet AML requirements of UAE</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#4f2e80] flex items-center justify-center mt-0.5">
                        <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                      </div>
                      <span className="text-gray-200 text-sm sm:text-[15px] lg:text-base">Simplify complex compliance into clear steps</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-[#4f2e80] flex items-center justify-center mt-0.5">
                        <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />
                      </div>
                      <span className="text-gray-200 text-sm sm:text-[15px] lg:text-base">Tailored solutions for high-risk sectors</span>
                    </li>
                  </ul>

                  <p className="text-[#9d7dff] font-bold italic text-base sm:text-lg mb-8 sm:mb-10">
                    Audit Tomorrow? Be Ready Today.
                  </p>

                  {/* WhatsApp + Call buttons */}
                  <div className="flex flex-row items-stretch gap-3 sm:gap-4">
                    <a
                      href={whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1ebe5a] text-white px-3 sm:px-6 py-3 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 shadow-lg shadow-green-500/30 hover:-translate-y-0.5"
                    >
                      <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span>WhatsApp Now</span>
                    </a>

                    <a
                      href="tel:+971526806400"
                      className="group flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#e63946] hover:bg-[#d32f3f] text-white px-3 sm:px-6 py-3 rounded-full font-semibold text-xs sm:text-sm transition-all duration-300 shadow-lg shadow-red-500/30 hover:-translate-y-0.5"
                    >
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                      <span>Call Us Now</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Contact Form - 5 columns */}
              <motion.div
                id="consultation-form"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="lg:col-span-5 scroll-mt-24"
              >
                <div className="relative">
                  <div className="relative bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/20">
                    <div className="relative p-6 sm:p-8 bg-[#4f2e80]">
                      <div className="flex items-center justify-between mb-5 sm:mb-6">
                        <div className="flex items-center gap-3">
                          <div className="p-2.5 sm:p-3 rounded-xl bg-white/10 backdrop-blur-sm">
                            <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white">GET STARTED NOW</h3>
                            <p className="text-blue-100 text-xs sm:text-sm mt-1">Speak directly with our experts</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="p-5 sm:p-8">
                      {isSubmitted ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="text-center py-12"
                        >
                          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                            <CheckCircle className="w-10 h-10 text-green-600" />
                          </div>
                          <h4 className="text-2xl font-bold text-gray-900 mb-2">Thank You!</h4>
                          <p className="text-gray-600">Our CA expert will contact you within 30 minutes.</p>
                        </motion.div>
                      ) : (
                        <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">

                          {/* Full Name */}
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                              Full Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                </svg>
                              </div>
                              <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                required
                                className="w-full pl-10 pr-4 py-3 sm:py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 hover:bg-white focus:bg-white text-gray-900 placeholder-gray-400"
                              />
                            </div>
                          </div>

                          {/* Mobile Number */}
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                              Mobile Number <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Phone className="w-5 h-5 text-gray-400" />
                              </div>
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your mobile number"
                                required
                                className="w-full pl-10 pr-4 py-3 sm:py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 hover:bg-white focus:bg-white text-gray-900 placeholder-gray-400"
                              />
                            </div>
                          </div>
                          
                          {/* Company Name — required */}
                          <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">
                              Company Name <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                              </div>
                              <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleChange}
                                placeholder="Enter your company name"
                                required
                                className="w-full pl-10 pr-4 py-3 sm:py-3.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-gray-50 hover:bg-white focus:bg-white text-gray-900 placeholder-gray-400"
                              />
                            </div>
                          </div>


                          {/* Submit Button */}
                          <button
                            type="submit"
                            disabled={isLoading}
                            className="group relative w-full bg-[#4f2e80] transition-all duration-300 text-white py-3.5 sm:py-4 rounded-xl font-semibold shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-600/40 transform hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed mt-2 sm:mt-4"
                          >
                            <span className="relative z-10 flex items-center justify-center gap-2 text-sm sm:text-base">
                              <Calendar className="w-4 h-4 sm:w-5 sm:h-5" />
                              {isLoading ? "Submitting..." : "Get Free Consultation"}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
      {/* ==================== END HERO BANNER ==================== */}

      <AMLCompliancePackages />
      <AMLServices />
      <DNFBPCategories />
      <WhyDNFBPCompliance />
      <DNFBPCTA />
      <AMLTypesSolutions />
      <UAERegulations />
      <WhyChooseUs />
      <Testimonials />
      <ConsultationCTA />
      <FAQSection />

      {/* ✅ Footer now scrolls to Hero form instead of opening popup */}
      <Footer onOpenPopup={scrollToConsultationForm} />
    </>
  );
}