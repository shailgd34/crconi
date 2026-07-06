"use client";



import ClientSection from "@/app/components/Financial_Components/ClientSection";

import HeroBanner from "@/app/components/finance-and-risk-consulting-components/HeroBanner";
import FinanceStats from "@/app/components/finance-and-risk-consulting-components/FinanceStats";
import Testimonials from "@/app/components/Overview_Components/Testimonials";
import FinanceService from "@/app/components/finance-and-risk-consulting-components/FinanceService";
import AboutFinance from "@/app/components/finance-and-risk-consulting-components/AboutFinance";
import FaqSection from "@/app/components/finance-and-risk-consulting-components/FaqSection";
import ContactSection from "@/app/components/finance-and-risk-consulting-components/ContactSection";

export default function AIMachinePage() {
  return (
    <>
      <HeroBanner />
      <FinanceStats />
      <Testimonials show="rest"/>
      <FinanceService
      subtitle="FP&A and GRC solutions that are contemporary,
integrated, accessible and assist your GenAI strategy"
      />
      <AboutFinance/>
      <ClientSection />
      <FaqSection/>
      
      <ContactSection
      isVideo={false}
      title="Ensure brand resiliency, operational cadence and smart application of contemporary technologies."
        description="Get in touch with us to know more about how we provide a substantive and proven approach towards finance operations and risk consulting."
        image="/assets/images/all-images/finpic5.webp" 
      />
    </>
  );
}
