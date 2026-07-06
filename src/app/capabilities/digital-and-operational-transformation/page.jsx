"use client";

import CounterSection from "@/app/components/ai-and-machine-learning_Components/02Counter";

import Services from "@/app/components/ai-and-machine-learning_Components/04Services";
import AccordionSection from "@/app/components/ai-and-machine-learning_Components/05FaqData";
import ContactSection from "@/app/components/ai-and-machine-learning_Components/06ContactSection";
import HeroBanner from "@/app/components/digital_operations_components/HeroBanner";
import ClientSection from "@/app/components/Financial_Components/ClientSection";
import { FactIcon } from "@/app/components/data/facts";
import VideoSection from "@/app/components/digital_operations_components/VideoSection";
import { services02 } from "@/app/components/data/services";
import FaqSection from "@/app/components/digital_operations_components/FaqSection";

export default function AIMachinePage() {
  return (
    <>
      <HeroBanner />
      <CounterSection 
        title="Simplify and unburden your operational matrix"
        subtitle="We show you how to turn strategic inputs into tangible results, quicker and more efficiently."
        description="Our approach highlights autonomous operations that mitigate rising costs and talent scarcity. Let cloud and data technologies work for you, the way they were intended to."
        facts={FactIcon}
  start={4}
  end={8}
      />
      <VideoSection/>
      <Services subtitle="Understanding and orchestrating data and decisions across systems is critical for agentic AI success." 
      services={services02}
              start={9}
              end={15}
      
      />
      <ClientSection />
      <FaqSection/>
      <ContactSection
  title="Discover next generational digital and operational excellence."
  description="Get in touch with us to know more about how we bring together the best of traditional and new age thinking and technologies to deliver high impact, end to end transformations."
  image="/assets/images/all-images/dPic2.webp" // 👈 Add your image here
/>
    </>
  );
}
