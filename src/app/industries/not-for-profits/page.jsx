"use client";

import AboutUsSection from "@/app/components/NotForProfit_Components/AboutUs03";
import AccordionSection from "@/app/components/NotForProfit_Components/Accordion06";
import Banner from "@/app/components/NotForProfit_Components/Banner01";
import Facts from "@/app/components/NotForProfit_Components/Facts05";
import NfpContactSection from "@/app/components/NotForProfit_Components/NfpContact07";
import ServicesSection from "@/app/components/NotForProfit_Components/Services04";
import ThinkingSection from "@/app/components/NotForProfit_Components/Thinking02";



export default function notforprofitPage() {
  return (
    <>
      <section className="">
        <Banner/>
      <ThinkingSection/>
      <AboutUsSection/>
      <ServicesSection/>
      <Facts/>
      <AccordionSection/>
      <NfpContactSection/>
      </section>
    </>
  );
}