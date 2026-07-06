import React from "react";
import Link from "next/link";
export default function ContactUs() {
  return (
    <section className="wrapper">
      <div className="container pb-[0rem]">
       
        
        
        {/*/.row */}
        <div className="flex flex-wrap mx-[-7.5px] !mb-[4rem] xl:!mb-[4rem] lg:!mb-[4rem] md:!mb-[4rem] items-start p-4 gap-y-4 lg:p-8 bg-white rounded-lg shadow-md">
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
            <figure className="m-0 p-0 image-overlay-hover relative overflow-hidden">
              <img
                className="w-full rounded-lg pr-0 sm:pr-12"
                srcSet="/assets/images/all-images/Contact Us.webp"
                alt="img"
                src="/assets/images/all-images/Contact Us.webp"
                width={800}
                height={925}
              />
            </figure>
          </div>
          {/*/column */}
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px]  max-w-full section-title8">
          <h5
                className="lg:ms-10 ms-0 text-primary-indigo"
                data-aos="fade-up"
                data-aos-duration="1000"
              >
                Contact us
              </h5>

            <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]">
              The challenges facing corporates in today’s environment, are wide and varied, and need a steady hand and proven expertise. 
            </h3>
            <p className="!mb-7 text-normal font-normal text-gray-950 text-[16px] lg:text-[18px]">
              Get in touch to experience a new age of understanding and delivering value to
a broader customer base, through a rapidly evolving Gen AI disruption. Cut
through the hype and focus on delivering your strategic goals. We show you how.
            </p>
             <div className="mt-4 flex flex-wrap gap-2 relative">
                <Link href="/contact" className="group btn btn-primary1">
                  Get In Touch
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
            {/*/.row */}
          </div>
          {/*/column */}
        </div>
        {/*/.row */}
      </div>
      {/* /.container */}
    </section>
  );
}
