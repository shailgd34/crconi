"use client";

import ContactSection from "@/app/components/finance-and-risk-consulting-components/ContactSection";
import ClientSection from "@/app/components/Financial_Components/ClientSection";

import AboutUsSection from "@/app/components/strategy-advisory-and-innovation-components/AboutUs";
import FaqSection from "@/app/components/strategy-advisory-and-innovation-components/FaqSection";
import HeroBanner from "@/app/components/strategy-advisory-and-innovation-components/HeroBanner";
import Services from "@/app/components/strategy-advisory-and-innovation-components/Services";
import WhyChooseUs from "@/app/components/strategy-advisory-and-innovation-components/WhyChooseUs";

export default function AIMachinePage() {
  return (
    <>
      <HeroBanner/>
      <Services/>
      <WhyChooseUs/>
      <AboutUsSection/>
      <ClientSection/>
      <FaqSection/>
      <ContactSection
      isVideo={true}
      title="Discover how to harness rapidly changing global paradigms
to deliver impactful outcomes."
        description="Get in touch with us to know more about how we bring together the
best of traditional and new age thinking, in effecting powerful
strategies that lead to innovation and value creation."
        videoSrc="/assets/videos/savideo2.mp4" 
      />
      
    </>
  );
}
