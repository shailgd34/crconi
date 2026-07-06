"use client";

import ChooseUs from "@/app/components/Financial_Components/ChooseUs";
import ClientSection from "@/app/components/Financial_Components/ClientSection";
import DiffrentSection from "@/app/components/Financial_Components/DiffrentSection";
import FactSection from "@/app/components/Financial_Components/FactSection";
import FinancialHero from "@/app/components/Financial_Components/FinancialHero";
import OurExperts from "@/app/components/Financial_Components/OurExperts";



export default function FinancialServicesPage() {
  return (
    <>
      <FinancialHero/>
      <OurExperts/>
      <ClientSection/>
      <ChooseUs/>
      <FactSection/>
      <DiffrentSection/>
    </>
  );
}