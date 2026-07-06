"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const IndustriesData = [
  {
    icon: "/assets/images/all-images/saicon1.svg",
    title: "Strategy to Implementation",
    description:
      "65% of leaders rated implementing strategy as equal in importance to crafting strategy.",
  },
  {
    icon: "/assets/images/all-images/saicon2.svg",
    title: "Benefits Realisation",
    description:
      "Only 2% of leaders are confident that they will achieve 80-100% of their strategic objectives.",
  },
  {
    icon: "/assets/images/all-images/saicon3.svg",
    title: "Organisational cohesion",
    description:
      "Nearly 35% of leaders cited a lack of organisational cohesion and co-operation as a barrier to achieving strategic and innovation objectives.",
  },
  {
    icon: "/assets/images/all-images/saicon4.svg",
    title: "Skilled Workforce",
    description: "38% of organisations say they either currently have or will have a skills gap in the next 6-12 months, for meeting their innovation goals.",
  },

  {
    icon: "/assets/images/all-images/saicon5.svg",
    title: "Impactful Communications",
    description: "A whopping 90%+ of employees either do not know about or understand their organisations innovation strategy or plan.",
  },

  {
    icon: "/assets/images/all-images/saicon6.svg",
    title: "Innovation Trajectory",
    description: "65% of leaders think their organisation excels at innovation, down from 78% in 2025.",
  },
];

export default function WhatWeDo() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <section className="sm:py-20 py-10 overflow-hidden">
      <div className="container">
        
        <div className="section-title8 text-center mb-14 max-w-[100%] lg:max-w-[80%]">
          <h5 className="lg:ms-10 ms-0 text-primary-indigo aos-init aos-animate">Strategy and Innovation Highlights</h5>
          <h4 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
  Gain insights, enhance productivity, unlock opportunities.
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
                  <p className="!mb-0">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
