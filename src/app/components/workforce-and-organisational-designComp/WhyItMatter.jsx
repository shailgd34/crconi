import React from "react";

const IndustriesData = [
  {
    
    description:
      "Pivot workforce with organisational headwinds, change periods and uncertainty.",
  },
  {
    
    description:
      "Reduce technology, data and process complexity by strategically aligning human or AI agents with tasks",
  },
  {
    
    description:
      "Enhanced threat protection and response by utilising data and Gen AI for lightning fast decisioning response.",
  },
  {
    
    description: "Lead from the top through purposeful, insightful and results oriented leadership coaching and role clarity.",
  },
  {
    
    description: "Develop a robust, productive, strong and decisive culture which puts people first",
  },
  

];

export default function WhyItMatter() {
  return (
    <section className="about-us bg-white py-12 lg:py-20">
      <div className="container">
        <div className="flex flex-wrap mx-[-15px] md:mx-[-20px] xl:mx-[-35px] items-center">
          {/* Left Column (Images) */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] xl:!px-[35px] lg:!px-[20px] md:!px-[20px] !px-[15px] max-w-full ">
            <div className="flex flex-wrap mx-[-15px] xl:mx-[-12.5px] !mt-[-25px] items-center">
              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full !px-[15px] xl:!px-[12.5px] !mt-[25px]">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden">
                  <video
                    className="w-full h-auto rounded"
                    src="/assets/videos/wovideo2.mp4"
                    width={625}
                    height={590}
                    autoPlay
                    loop
                    muted
                    playsInline
                  />
                </figure>
              </div>

              <div className="xl:w-6/12 lg:w-6/12 md:w-6/12 w-full !px-[15px] xl:!px-[12.5px] !self-center !mt-[25px] gap-4">
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden text-center flex justify-center mb-4">
                  <img
                    className="rounded-[0.4rem] w-full"
                    srcSet="/assets/images/all-images/wopic3.webp"
                    alt="img"
                    src="/assets/images/all-images/wopic3.webp"
                    width={293}
                    height={260}
                  />
                </figure>
                <figure className="rounded-[0.4rem] image-overlay-hover relative overflow-hidden text-center flex justify-center">
                  <img
                    className="rounded-[0.4rem] w-full"
                    srcSet="/assets/images/all-images/wopic4.webp"
                    alt="img"
                    src="/assets/images/all-images/wopic4.webp"
                    width={293}
                    height={260}
                  />
                </figure>
              </div>

              
            </div>
          </div>

          {/* Right Column (Text) */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] !mt-[30px] max-w-full section-title8 pl-2 lg:pl-8">
            <h5
              className="lg:ms-10 ms-0 text-primary-indigo"
              data-aos="fade-up"
              data-aos-duration="1000"
            >
              Why it matters
            </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
                Successfully architect and position
your human and technology capital.
              
            </h3>
            <p className="text-[18px] mb-2">The speed of change in today’s workforce is
dizzying. Utilise Gen AI to for its benefits, while augmenting your
human capital with purposeful and skills aligned tasks. We will provide
you with the tools and methods to achieve unforeseen gains.</p>

            <div className="flex flex-wrap mx-[-15px]  lg:mx-[-20px]">
          {IndustriesData.map((item, index) => (
            <div
              key={index}
              className="md:w-6/12 lg:w-6/12 xl:w-6/12 w-full flex-[0_0_auto] !px-[15px] max-w-full xl:!px-[20px] lg:!px-[20px] !mt-[40px]"
            >
              <div className="flex flex-start gap-2">
                <span><i class="fa-solid fa-check w-4 h-4 text-[0.7rem] leading-none !tracking-[normal] text-center flex justify-center items-center bg-[#e5cbff] text-indigo-primary rounded-full left-0 p-3"></i></span>
                <div>
                  
                  <p className="!mb-0 text-[18px]">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
          </div>
        </div>
      </div>
    </section>
  );
}
