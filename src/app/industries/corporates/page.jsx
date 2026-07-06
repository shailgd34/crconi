"use client";

import ComingSoon from "@/app/components/corporates_components/HeroBanner01";
import WhatWeDo from "@/app/components/corporates_components/WhatWeDo02";
import Cta from "@/app/components/corporates_components/VideoSection";
import ClientSection from "@/app/components/corporates_components/ExperienceSection";
import Services from "@/app/components/corporates_components/Services";
import WhyChoose from "@/app/components/corporates_components/WhyChoose";
import ContactUs from "@/app/components/corporates_components/ContactUs";


export default function CorporatesServicesPage() {
  return (
    <>
      <ComingSoon/>
      <WhatWeDo />
      <Cta/>
      <ClientSection/>
      <Services/>
      <WhyChoose/>
      <ContactUs/>
      
    </>
  );
}