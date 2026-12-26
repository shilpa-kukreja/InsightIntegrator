import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";

import SystemScopeSection from "./components/SystemScopeSection";
import OperatingPrincipleSection from "./components/OperatingPrincipleSection";
import TransitionScheduleSection from "./components/TransitionScheduleSection";
import PenaltiesSection from "./components/PenaltiesSection";
import ServicesSection from "./components/ServicesSection";
import AdditionalServicesSection from "./components/AdditionalServicesSection";
import DemoBookingSection from "./components/DemoBookingSection";
import WebinarRecordingSection from "./components/WebinarRecordingSection";
import FloatingConsultationButton from "./components/FloatingConsultationButton";

export const metadata = {
  title: "UAE E-Invoicing Compliance Services | Insight Integrators",
  description:
    "Prepare your business for UAE e-invoicing mandates with expert implementation, ERP integration, and compliance support in Dubai.",
};

export default function EInvoicingPage() {
  return (
    <>
      <Navbar />
      <Hero />
      <SystemScopeSection />
      <OperatingPrincipleSection />
      <TransitionScheduleSection />
      <PenaltiesSection />
      <ServicesSection />
      <WebinarRecordingSection />
      <AdditionalServicesSection />
      <DemoBookingSection />
      <Footer />
      <FloatingConsultationButton />
    </>
  );
}