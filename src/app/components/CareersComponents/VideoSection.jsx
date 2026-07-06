import React from "react";

export default function VideoSection() {
  return (
    <>
      <section
        className="wrapper image-wrapper bg-full bg-image bg-overlay bg-overlay-light-600 [background-size:cover] bg-[center_center] bg-no-repeat bg-scroll relative z-0  pt-8 lg:pt-20 pb-20 lg:pb-32 bg-white"
        
      >
        <div className="container pb-[0rem] relative z-10">
          <div className="flex flex-wrap items-center justify-between ">
            <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
              <figure className="m-0 p-0 relative overflow-hidden rounded-lg xl:pl-10 ">
                <video
                  className="w-full h-auto"
                  src="/assets/videos/cavideo.mp4"
                  width={625}
                  height={590}
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </figure>
            </div>
            {/*/column */}
            <div className="xl:w-5/12 lg:w-5/12 w-full flex-[0_0_auto]  max-w-full section-title8">
              <h5
                className="lg:ms-10 ms-0 text-primary-indigo"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                Join us
              </h5>

              <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
                What are you striving towards? We can get you there.
              </h3>
              <p className="!mb-2 text-[18px] font-normal text-gray-950 leading-8">
                Our expectations are high, but you will learn unique approaches
                and be supported by a team that will be partners in your journey
                towards building your skills and delivering valuable outcomes to
                our clients.
              </p>
              <p className="!mb-2 text-[18px] font-normal text-gray-950 leading-8">
                We believe everyone has innate strengths that need to be
                harnessed in just the right way to best realise their individual
                potentials.
              </p>
              <h3 className="!mb-2 text-[24px] font-bold text-gray-950 leading-8 mt-5">
                Join us to grow, learn and connect.
              </h3>
             
              {/*/.row */}
            </div>
            {/*/column */}
          </div>
          {/*/.row */}
        </div>
        {/* /.container */}
      </section>
      <section className="wrapper !bg-[#ffffff] angled upper-end relative border-0 before:top-[-4rem] before:content-[''] before:block before:absolute before:z-0 before:border-l-transparent before:border-r-[100vw] before:border-t-[4rem] before:border-y-transparent before:border-[#fefefe] before:border-0 before:border-solid before:right-0 after:content-[''] after:block after:absolute after:z-0 after:border-y-transparent after:border-[#fefefe] after:border-0 after:border-solid after:right-0"></section>
    </>
  );
}
