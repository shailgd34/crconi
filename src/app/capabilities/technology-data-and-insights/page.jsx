"use client";

import ContactSection from "@/app/components/finance-and-risk-consulting-components/ContactSection";
import ClientSection from "@/app/components/Financial_Components/ClientSection";

import AboutUsSection from "@/app/components/technology-data-and-insights-compoenets/AboutUsSection";
import CounterSection from "@/app/components/technology-data-and-insights-compoenets/CounterSection";
import FaqSection from "@/app/components/technology-data-and-insights-compoenets/FaqSection";
import HeroBanner from "@/app/components/technology-data-and-insights-compoenets/HeroBanner";
import WhyItMatter from "@/app/components/technology-data-and-insights-compoenets/WhyItMatter";

export default function DataTechPage() {
  return (
    <>
      <HeroBanner/>
      <CounterSection/>
      <AboutUsSection/>
      <WhyItMatter/>
      <ClientSection />
      <FaqSection/>
      <ContactSection
      isVideo={true}
      title="Optimise your digital architecture to best serve your
organisation's current and future ambitions."
        description="Get in touch with us to know more about how your technology and
data journey can be simplified while accelerating value and returns.
You’ve got the “What”, we show you “How”"
        videoSrc="/assets/videos/tdvideo2.mp4" 
      />
      
    </>
  );
}
