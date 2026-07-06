import React from "react";
import Link from "next/link";
export default function NfpContactSection() {
  return (
    <section className="wrapper py-8 lg:py-20 bg-gradient-blend">
      <div className="container ">
       
        
        
        {/*/.row */}
        <div className="flex flex-wrap mx-[-7.5px] items-center p-4 gap-y-4 lg:p-8 ">
          <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] px-[7.5px] max-w-full">
            <figure className="m-0 p-0 image-overlay-hover relative overflow-hidden">
              <img
                className="w-full pr-0 sm:pr-12"
                srcSet="/assets/images/all-images/gfscontact.webp"
                alt="img"
                src="/assets/images/all-images/gfscontact.webp"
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
              See real change that powers your organisation through challenges and prepares you for the AI decade. 
            </h3>
            <p className="!mb-7 text-[18px] font-normal text-gray-950">
              Get in touch with us to know more about how we can provide a truly transformative change that is not only sustainable but amplifies your impact to your service base.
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
