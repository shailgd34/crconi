"use client";

import BannerTM from "@/app/components/Telecommunications_Media_Components/01HeroBanner";
import WhatIDo from "@/app/components/Telecommunications_Media_Components/02WhatIDo";
import OurThink from "@/app/components/Telecommunications_Media_Components/03OurThinking";
import ServicesSection from "@/app/components/Telecommunications_Media_Components/04WhatWeDo";
import Facts from "@/app/components/Telecommunications_Media_Components/05CounterSection";
import ChooseUs from "@/app/components/Telecommunications_Media_Components/06Tabsection";
import NfpContactSection from "@/app/components/Telecommunications_Media_Components/07ContactUs";


export default function TelecommunicationsMedia() {
  return (
    <main>
<BannerTM />
<WhatIDo />
<OurThink/>
<ServicesSection/>
<Facts/>
<ChooseUs/>
<NfpContactSection />

    </main>
      
  )
}
