"use client";

import HeroBanner from "@/app/components/defence_and_national_security/01HeroBanner";
import AboutSection from "@/app/components/defence_and_national_security/02AboutSection";
import ThinkingSection from "@/app/components/defence_and_national_security/03ThinkingSection";
import StickySection from "@/app/components/defence_and_national_security/04StickySection";
import WhatMeans from "@/app/components/defence_and_national_security/05WhatMeansSection";
import ContactSection from "@/app/components/defence_and_national_security/06ContactSection";





export default function DefenceandNationalSecurityPage() {
  return (
    <>
      <main className="bg-[#f0f0f8]">
        <HeroBanner/>
      <AboutSection/>
      <ThinkingSection/>
      <StickySection/>
      <WhatMeans/>
      <ContactSection/>
      </main>
    </>
  );
}