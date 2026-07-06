import React from "react";
import Link from "next/link";
export default function NfpContactSection() {
  return (
    <section className="wrapper py-8 lg:py-20 bg-white">
      <div className="container">
       
        
        
        {/*/.row */}
        <div className="flex flex-wrap mx-[-7.5px] items-start p-4 gap-y-4 lg:p-8 bg-white rounded-lg shadow-md">
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
            <figure className="m-0 p-0 image-overlay-hover relative overflow-hidden">
              <img
                className="w-full pr-0 sm:pr-12"
                srcSet="/assets/images/all-images/Pic 7.webp"
                alt="img"
                src="/assets/images/all-images/Pic 7.webp"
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
              Scale your operations and enhance your reach and impact. 
            </h3>
            <p className="!mb-7 text-[18px] font-normal text-gray-950">
              Your legacy of contributing to and maintaining the social fabric is priceless. Let us help you focus on what you do best while taking away the noise and complexity of running your organisation.
            </p>
             <div className="mt-8 flex flex-wrap gap-4 relative">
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
