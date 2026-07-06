"use client";

import ContactSection from "@/app/components/finance-and-risk-consulting-components/ContactSection";
import ClientSection from "@/app/components/Financial_Components/ClientSection";
import FactSection from "@/app/components/workforce-and-organisational-designComp/FactSection";
import FaqSection from "@/app/components/workforce-and-organisational-designComp/FaqSection";
import Features from "@/app/components/workforce-and-organisational-designComp/Features";
import HeroBanner from "@/app/components/workforce-and-organisational-designComp/HeroBanner";
import OurServices from "@/app/components/workforce-and-organisational-designComp/OurServices";
import WhyItMatter from "@/app/components/workforce-and-organisational-designComp/WhyItMatter";

export default function DataTechPage() {
  return (
    <>
      <HeroBanner/>
      <FactSection/>
      <Features/>
      <OurServices/>
      
      <WhyItMatter/>
      <ClientSection />
      <FaqSection/>
      <ContactSection
      isVideo={false}
      title="Unleash a talent revolution, empower your teams and design
a human-agentic workforce, that is future ready"
        description="Get in touch withus to know more about how ourdeep expertise in
workforce advisory and organisational design, coupled with Gen AI,
enables a nimble, highly efficient and agentic organisation.
Build the workforceofthe future, today. Let us show you how."
        videoSrc="/assets/videos/tdvideo2.mp4" 
        image="/assets/images/all-images/wopic5.webp"
      />
      
    </>
  );
}
