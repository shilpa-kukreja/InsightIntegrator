import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustStrip from "./components/TrustStrip";
import ReadinessComparisonSection from "./components/ReadinessComparisonSection";
import TimelineSection from "./components/TimelineSection";
import WhatWeDoSection from "./components/WhatWeDoSection";
import SolutionCoversSection from "./components/SolutionCoversSection";
import AspPeppolSection from "./components/AspPeppolSection";
import ErpComparisonSection from "./components/ErpComparisonSection";
import HowItWorksSection from "./components/HowItWorksSection";
import DemoBookingSection from "./components/DemoBookingSection";
import FaqSection from "./components/FaqSection";
import RequirementsSection from "./components/RequirementsSection";
import WhoActsNowSection from "./components/WhoActsNowSection";
import AspSelectionSection from "./components/AspSelectionSection";
import StaffTrainingSection from "./components/StaffTrainingSection";
import CorporateSolutionsSection from "./components/CorporateSolutionsSection";
import PricingSection from "./components/PricingSection";
import SupplierReadinessSection from "./components/SupplierReadinessSection";
import DeadlinesSection from "./components/DeadlinesSection";
import Footer from "./components/Footer";
import FloatingConsultationButton from "../e-invoicing-consultancy/components/FloatingConsultationButton";



export const metadata = {
  title: "UAE E-Invoicing Compliance Services | Insight Integrators",
  description:
    "Prepare your business for UAE e-invoicing mandates with expert implementation, ERP integration, and compliance support in Dubai.",
};

export default function EInvoicingPage() {
  return (
   <>
   <Navbar/>
   <Hero/>
    <WhatWeDoSection/>
   {/* <TrustStrip/> */}
   <ReadinessComparisonSection/>
   <TimelineSection/>
  
   <SolutionCoversSection/>
   {/* <AspPeppolSection/> */}
   {/* <ErpComparisonSection/> */}
   <HowItWorksSection/>
   <DemoBookingSection/>
   
   <FaqSection/>
   {/* <RequirementsSection/> */}
   {/* <WhoActsNowSection/> */}
   {/* <AspSelectionSection/> */}
   {/* <StaffTrainingSection/> */}
   {/* <CorporateSolutionsSection/> */}
   {/* <PricingSection/> */}
   {/* <SupplierReadinessSection/> */}
   {/* <DeadlinesSection/> */}
   <Footer/>
   <FloatingConsultationButton/>
   </>
  );
}