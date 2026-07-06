"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const IndustriesData = [
  {
    icon: "/assets/images/all-images/Retail and FMCG.webp",
    title: "Retail and FMCG",
    description:
      "We provide cyber resilience, AI enabled omnichannel commerce, digital experiences and specialist transformation services.",
  },
  {
    icon: "/assets/images/all-images/Internet and Telecommunications.webp",
    title: "Internet and Telecommunications",
    description:
      "Tailored insights, data privacy, AI driven operations, digital channels and payments transformation.",
  },
  {
    icon: "/assets/images/all-images/Utilities.webp",
    title: "Utilities",
    description:
      "Contemporary customer journeys utilising best of breed CX, nimble operating models and robust governance models.",
  },
  {
    icon: "/assets/images/all-images/Technology.webp",
    title: "Technology",
    description: "Digital operations, speed to market, engaging customer interactions, data and cyber transformations ",
  },

  {
    icon: "/assets/images/all-images/LifeScience&HealthCare.webp",
    title: "Life Sciences and Health Care",
    description: "We provide cyber resilience, AI enabled omnichannel commerce, digital experiences and specialist transformation services.",
  },

  {
    icon: "/assets/images/all-images/Infrastructure.webp",
    title: "Infrastructure",
    description: "Commercial advisory, regulatory compliance, workforce management, operational agility, sourcing and procurement",
  },
];

export default function WhatWeDo() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <section className="sm:py-20 py-10 overflow-hidden">
      <div className="container">
        
        <div className="section-title8 text-center mb-14 max-w-[80%]">
          <h5 className="lg:ms-10 ms-0 text-primary-indigo aos-init aos-animate">What we do</h5>
          <h4 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
  We provide deep expertise across a breadth of corporate sectors
  accuring alignment and integration of prevalent digital and
  technology trends.
</h4>
        </div>
        <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-40px]">
          {IndustriesData.map((item, index) => (
            <div
              key={index}
              className="md:w-6/12 lg:w-4/12 xl:w-4/12 w-full flex-[0_0_auto] !px-[15px] max-w-full xl:!px-[35px] lg:!px-[20px] !mt-[40px]"
            >
              <div className="flex flex-start gap-4">
                <div className="w-16 h-16 shrink-0">
  <img
    src={item.icon}
    alt={item.title}
    className="w-full h-full object-contain object-center hover:-translate-y-1.5 transition-all duration-[400ms]"
  />
</div>
                <div>
                  <h4 className="!text-2xl font-semibold pb-2">{item.title}</h4>
                  <p className="!mb-0 text-[16px] lg:text-[18px]">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
