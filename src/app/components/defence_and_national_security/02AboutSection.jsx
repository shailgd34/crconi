"use client";

import Link from "next/link";
export const services = [
  {
    src: "/assets/images/all-images/Strategy.svg",
    title: "Strategy",
    description: "We provide strategic advice for various areas such as procurement, commercials, workforce optimisation and business case development."
  },
  {
    src: "/assets/images/all-images/Acquisition.svg",
    title: "Acquisition",
    description: "Acquiring a capability is complex. Our Defence expertise eases this process, with a focus on your specific future requirements and how they can be achieved through partners in defence industry."
  },
  {
   src: "/assets/images/all-images/Delivery.svg",
    title: "Delivery",
    description: "We have expertise in delivering outcomes of all sizes and across capabilities. Our skills can be harnessed to deliver amongst other outcomes, technology uplift, cyber readiness and process optimisation."
  },
  {
   src: "/assets/images/all-images/Sustainment.svg",
    title: "Sustainment",
    description: "Successfully sustaining a capability, while ensuring it works well with existing Defence infrastructure is crucial. We have expertise in applying successful sustainment functions through below the line and defence industry partners."
  }
];

export default function AboutSection() {
  return (
<section className="py-4 lg:py-20">
    <div className="container">
        <div className="flex flex-wrap mx-[-7.5px] !mt-[0px] !mb-[4rem] xl:!mb-[4rem] lg:!mb-[4rem] md:!mb-[4rem] items-center">
          
          {/*/column */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] !mt-[50px] max-w-full pl-4 section-title8">
          <h5
                className="lg:ms-10 ms-0 text-primary-indigo"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                What we do
              </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              Apply our expertise to safeguard our nation and our interests  
            </h3>
            <p className="!mb-7 text-normal text-[18px] text-gray-950">
              In a rapidly evolving global environment, being agile, aware and capable is more important than ever. The ability to defend and respond to threats has gone through a paradigm shift, with technology and the mechanism to apply it evolving every day.
            </p>
            <p className="!mb-7 text-normal text-[18px] text-gray-950">
              With more than two decades of hands-on experience in delivering defence and national security outcomes, across the defence capability lifecycle, we are informed and equipped, to meet your goals.
            </p>
           
            {/*/.row */}
          </div>
          {/*/column */}
          <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full relative">
           <div
          className="absolute hidden xl:block lg:block md:block"
          style={{
            top: "50%",
            left: "50%",
            width: "200%",
            height: "auto",
            transform: "translate(-50%, -50%)",
            
          }}
        >
          <img
            className="w-full"
            alt="image"
            src="/assets/images/bg//blurry.png"
            width={1400}
            height={1080}
          />
        </div>
            <figure className="m-0 p-0 image-overlay-hover relative overflow-hidden rounded-lg">
             <video
                className="w-full h-auto"
                src="/assets/videos/Videod1.mp4"
                width={625}
                height={590}
                autoPlay
                loop
                muted
                playsInline
              />
            
            </figure>
          </div>
        </div>


        <div className="flex flex-wrap mx-[-15px] xl:mx-[-35px] lg:mx-[-20px] !mt-[-30px] !text-center items-baselines">
      {services.map((service, index) => (
        <div
          key={index}
          className="md:w-6/12 lg:w-3/12 xl:w-3/12 w-full flex flex-col flex-[0_0_auto] !px-[15px] xl:!px-[35px] lg:!px-[20px] !mt-[30px] max-w-full justify-start items-center text-center"
        >
          <img src={service.src} srcSet={service.src} alt={service.title} className="w-16 h-16 mb-4 hover:-translate-y-1.5 transition-all duration-[400ms]" />
          <h4 className="font-semibold text-[24px] mb-3">{service.title}</h4>
          <p className="!mb-2 text-[18px]">{service.description}</p>
        </div>
      ))}
    </div>
    </div>
</section>
  )
}
