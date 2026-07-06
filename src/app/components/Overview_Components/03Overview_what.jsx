"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const IndustriesData = [
  {
    icon: "/assets/images/all-images/Advisory.webp",
    title: "Advisory",
    description:
      "Our insights and experience identifies and solves business challenges across industry sectors while giving you a strategic and competitive edge.",
  },
  {
    icon: "/assets/images/all-images/Project Delivery.webp",
    title: "Project Delivery",
    description:
      "We have deep experience in delivering projects of all sizes. Our focus is always on realising the stated benefits, on time and within budget.",
  },
  {
    icon: "/assets/images/all-images/Digital Tx.webp",
    title: "Digital Transformation",
    description:
      "We deliver the building blocks of Digital Strategy, Business Model, Technology and the Orchestration to enable a successful digital transformation.",
  },
  {
    icon: "/assets/images/all-images/Tech Uplift.webp",
    title: "Technology Uplift",
    description:
      "The AI era demands Faster, Agile, Connected, Responsive and Secure technology. Discover what contemporary technology solutions can do for you and your client base.",
  },

  {
    icon: "/assets/images/all-images/Cyber and Compliance.webp",
    title: "Cyber and Compliance",
    description:
      "With data breaches a daily occurrence, we excel in providing secure and battle tested cyber and data security solutions that provide business resilience and peace of mind.",
  },

  {
    icon: "/assets/images/all-images/Assurance.webp",
    title: "Assurance",
    description:
      "From regulatory compliance to internal governance, we have expertise to ensure timely and cost effective alignment and adherence to your assurance demands.",
  },
];

export default function WhatWeDoOverview() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <section className="sm:py-20 py-10 overflow-hidden">
      <div className="container">
        <div className="section-title10 text-left mb-14 max-w-[100%] ">
          <h5
            className="lg:ms-10 ms-0 text-primary-indigo"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            What we do
          </h5>
          <h4 className="mb-6 text-[clamp(1.2rem,2vw,2rem)] font-medium leading-snug w-full lg:w-[70%]">
            Our deep insights and bespoke services enable you to chart a
            sustainable path to achieving your goals and acquiring long term
            value.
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
