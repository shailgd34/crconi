import React from "react";
import HeroBanner from "../components/aboutComponents/HeroBanner";
import VideoSection from "../components/aboutComponents/VideoSection";
import Services from "../components/ai-and-machine-learning_Components/04Services";
import { services02 } from "@/app/components/data/services";
import ExperienceSection from "../components/Overview_Components/04OverView_Experiences";
import OfferSection from "../components/aboutComponents/OfferSection";
import ClientSection from "../components/Financial_Components/ClientSection";
import ContactSection from "@/app/components/ai-and-machine-learning_Components/06ContactSection";
import Team from "../components/aboutComponents/Team";




const page = () => {
  return (
    <>
      <HeroBanner />
      <VideoSection />
      <Services
        subtitle="From the C-suite to the frontline, we deliver value through our insights and expertise."
        services={services02}
        start={15}
        end={22}
        title="OUR FIRM"
      />
      <ExperienceSection/>
      <OfferSection/>
      <ClientSection/>
      <Team/>
      <ContactSection
            isVideo={false}
            title="Realise your untapped potential, turn challenges into
value-add opportunities and make a meaningful impact far
beyond your organisation"
              description="Get in touch withus to know more about how our deep expertise
across sectors and geographies will assist you in truly achieving
outsized goals. We show you how our perpetual innovation cycle
assists you in reinventing and transforming your organisation."
              videoSrc="/assets/videos/tdvideo2.mp4" 
              image="/assets/images/all-images/abpic7.webp"
            />
      
      
    </>
  );
};

export default page;
