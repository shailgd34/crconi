"use client";

import HeroBanner from "@/app/components/ai-and-machine-learning_Components/01Herobanner";
import CounterSection from "@/app/components/ai-and-machine-learning_Components/02Counter";
import Features from "@/app/components/ai-and-machine-learning_Components/03Features";
import Services from "@/app/components/ai-and-machine-learning_Components/04Services";
import AccordionSection from "@/app/components/ai-and-machine-learning_Components/05FaqData";
import ContactSection from "@/app/components/ai-and-machine-learning_Components/06ContactSection";
import ClientSection from "@/app/components/Financial_Components/ClientSection";
import { FactIcon } from "@/app/components/data/facts";
import { services02 } from "@/app/components/data/services";

export default function AIMachinePage() {
  return (
    <>
      <HeroBanner />
      <CounterSection
        title="Move from Gen AI experimentation to agentic AI adoption"
        subtitle="We have designed our GenAI solutions to support you in every step of your AI adoption journey"
        description="Our approach is focused on tangible outcomes. Drive real returns, value and growth from the promise of GenAI. Turn ideas into actions that result in real returns and consistent improvements. We show you how."
        facts={FactIcon}
        start={0}
        end={4}
      />
      <Features />
      <Services
        subtitle="Understanding and orchestrating data and decisions across
                systems is critical for agentic AI success."
        services={services02}
        start={0}
        end={9}
      />
      <ClientSection />
      <AccordionSection />
      <ContactSection title="Take the next step in realising the immense potential of Gen AI, the way it was envisioned.
" description="Get in touch with us to know more about how we can provide a completely bespoke Gen AI service, that harnesses the best the industry has to offer in the agentic AI space." 
image="/assets/images/all-images/AIPic4.webp"
/>
    </>
  );
}
