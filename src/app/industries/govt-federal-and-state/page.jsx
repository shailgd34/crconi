"use client";

import BannerGFS from "@/app/components/GovtFederalandState_Components/01banner";
import PublicSector from "@/app/components/GovtFederalandState_Components/02PublicSector";
import ServiceSection from "@/app/components/GovtFederalandState_Components/03Services";
import UpToDate from "@/app/components/GovtFederalandState_Components/04UptoDate";
import HelpSection from "@/app/components/GovtFederalandState_Components/05HelpSection";
import StickySection from "@/app/components/GovtFederalandState_Components/06StickySection";
import NfpContactSection from "@/app/components/GovtFederalandState_Components/07ContactSection";



export default function govtfederalandstatePage() {
    return (
        <>
        <BannerGFS />
        <PublicSector />
        <ServiceSection />
        <UpToDate />
        <HelpSection />
        <StickySection/>
        <NfpContactSection />
        
        </>
    );
}

