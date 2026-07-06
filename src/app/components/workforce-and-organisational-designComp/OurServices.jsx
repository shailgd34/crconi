"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const IndustriesData = [
  {
    icon: "/assets/images/all-images/woicon5.svg",
    title: "Talent Acquisition and Nurturing",
    description:
      "Nurture your existing talent. Acquire future ready talent. Create human and AI harmony. Ask us how.",
  },
  {
    icon: "/assets/images/all-images/woicon6.svg",
    title: "Strategic Workforce Transformation",
    description:
      "Shape your workforce and organisational design with proactive strategic intent, not reactive cost pressures. We show you how.",
  },
  {
    icon: "/assets/images/all-images/woicon7.svg",
    title: "AI ready workforce",
    description:
      "Identify strategic shifts in your sector, what that means for your workforce and what skills uplift is needed.",
  },
  {
    icon: "/assets/images/all-images/woicon8.svg",
    title: "Leadership Coaching",
    description:
      "Don’t let your team be disillusioned with ineffective leadership. Create a purposeful, highly skilled leadership cohort.",
  },

  {
    icon: "/assets/images/all-images/woicon9.svg",
    title: "Decisioning intelligence",
    description:
      "Make the right decisions at the right level, by the right agent, whether human or AI. Realise immediate payoffs with less complexity",
  },

  {
    icon: "/assets/images/all-images/woicon10.svg",
    title: "Behavioural Science & Culture",
    description:
      "Realign your culture with your organisation’s strategy. Utilise your human experiences to inform cultural changes.",
  },
];

export default function OurServices() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <section className="sm:py-20 py-10 overflow-hidden" id="wo-help">
      <div className="container">
        <div className="section-title8 text-center mb-14 max-w-[100%] lg:max-w-[80%]">
          <h5 className="lg:ms-10 ms-0 text-primary-indigo aos-init aos-animate">
            How we can help
          </h5>
          <h4 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem] max-w-[100%] mx-auto lg:max-w-[60%]" >
            Transform today’s workforce into tomorrows human and agentic
            organisational capital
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
