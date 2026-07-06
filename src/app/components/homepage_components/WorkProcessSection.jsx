"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

const workProcessData = [
  {
    title: "Vision and Design",
    description:
      "We understand your vision and provide you with a realistic operational design that will work from Day 1.",
  },
  {
    title: "Validate and Build",
    description:
      "We validate the design with you and build the most optimum solution based on your ongoing feedback.",
  },
  {
    title: "Integrate and Monitor",
    description:
      "Once you've approved the solution, we seamlessly integrate it into your organisation and gather insights.",
  },
  {
    title: "Continuous Improvement",
    description:
      "Based on the insights gathered through ongoing monitoring, we provide you with strategic and tactical options for ongoing improvement.",
  },
];

export default function WorkProcessSection() {
  useEffect(() => {
    AOS.init({ once: true });
  }, []);

  return (
    <section className="sm:py-8 py-10 overflow-hidden">
      <div className="section-title8 text-center mb-14-">
        <h5>Engagement Model</h5>
        <h2 className="mb-8">
          Our 4 step client engagement
          <br />
          model for proven results.
        </h2>
      </div>
      <div className="container">
        <div className="grid lg:grid-cols-2 items-center gap-10">
          <div className="mx-auto">
            <img
              src="/assets/images/all-images/how.webp"
              alt="work-img6"
              width={500}
              height={500}
              className="object-cover w-full mix-blend-multiply"
            />
          </div>

          <div className="flex flex-col gap-6 lg:ps-6">
  {workProcessData.map((item, index) => (
    <div
  key={index}
  className="aos-init aos-animate pl-0 lg:pl-20"
  data-aos="fade-left"
  data-aos-duration="1400"
  data-aos-delay={index * 450}
>
  <div
    className={`relative group py-4 lg:px-12 px-6 ${index % 2 !== 0 ? 'lg:-ms-14 ms-0' : 'ms-0'} xl:max-w-[100%] bg-white rounded-lg flex flex-col gap-6 hover:-translate-y-1.5 hover:shadow-[0_4px_40px_0px_rgba(0,0,0,0.08)] transition-all duration-[400ms]`}
  >
    <div className="lg:absolute -start-[26px] top-1/2 lg:-translate-y-1/2">
      <div className="size-14 rounded-full flex items-center justify-center text-center bg-violet-200 group-hover:bg-primary-indigo group-hover:-rotate-y-360 transition-all duration-[400ms]">
        <p className="font-bold text-2xl text-primary-indigo group-hover:text-white transition-all duration-[400ms]">
          {String(index + 1).padStart(2, "0")}
        </p>
      </div>
    </div>
    <div>
      <h3 className="text-lg font-semibold mb-2">
        <a href="#">{item.title}</a>
      </h3>
      <p>{item.description}</p>
    </div>
  </div>
</div>


  ))}
</div>

        </div>
      </div>
    </section>
  );
}
