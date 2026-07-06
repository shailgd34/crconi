import React from "react";


export default function ThinkingSection() {
  return (
    <>
      <section className="wrapper image-wrapper bg-full bg-image bg-overlay bg-overlay-light-600 [background-size:cover] bg-[center_center] bg-no-repeat bg-scroll relative z-0 before:content-[''] before:block before:absolute before:z-[1] before:w-full before:h-full before:left-0 before:top-0 before:bg-[rgba(255,255,255,.6)] pt-8 lg:pt-20 pb-20 lg:pb-32"
        style={{ backgroundImage: "url(/assets/images/bg/bg23.webp)" }}>
        <div className="container pb-[0rem] relative z-10" >

          <div className="flex flex-wrap items-center flex-row-reverse">
            <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
              <figure className="m-0 p-0 relative overflow-hidden rounded-lg xl:pl-10 ">
                <video
                  className="w-full h-auto"
                  src="/assets/videos/NFPVideo1.mp4"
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
            <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] !mt-[30px] max-w-full section-title8">
              <h5
                className="lg:ms-10 ms-0 text-primary-indigo"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                Our thinking
              </h5>

              <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
                The future of Non-profits – new ideas for a new age.
              </h3>
              <p className="!mb-2 text-[18px] font-normal text-gray-950 leading-8">
                We see the non-profit space changing rapidly, and in some cases, struggling to keep pace with generational shifts.
              </p>
              <p className="!mb-2 text-[18px] font-normal text-gray-950 leading-8">

                Human needs are broadly the same, though the mechanisms to acquire resolutions have changed dramatically.
              </p>
              <p className="!mb-2 text-[18px] font-normal text-gray-950 leading-8">
                The next frontier in maximizing impact while staying true to your mission is more challenging than ever.
              </p>
              <p className="!mb-2 text-[18px] font-normal text-gray-950 leading-8">

                New ideas coupled with age old truisms will be crucial to success..
              </p>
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
