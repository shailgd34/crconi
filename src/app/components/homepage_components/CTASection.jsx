'use client';

import Link from 'next/link';

export default function CTASection() {
  return (
    <section>
      <div className="container mx-auto">
        <div className="grid md:grid-cols-12 gap-6 items-center max-w-[100%] sm:mx-auto">
          {/* Image Section */}
          <div className="lg:col-span-4 col-span-12 lg:flex lg:items-center lg:justify-center">
            <div className="image-overlay-hover relative overflow-hidden w-full rounded-md ">
              <img
                src="/assets/images/all-images/ctasec.webp" // Place this image in /public/assets/images/all-images/
                alt="Call to Action"
                className="object-cover w-full h-[360px] rounded-md "
                width={400}
                height={306}
                priority="true"
              />
            </div>
          </div>

          {/* Content Section */}
          <div className="p-6 sm:py-8 sm:px-8 bg-primary-indigo rounded-md lg:col-span-8 col-span-12">
            <h2 className="sm:text-4xl text-3xl leading-tight font-semibold text-white mb-4">
              Let us show you how we go beyond the hype and create sustainable value for you
              
            </h2>
            <p className="text-white mb-4 text-xl pb-4">
              Crconi Digital brings together the brightest minds to tackle the most complex challenges facing contemporary organisations.
              
            </p>
             <p className="text-white mb-4 text-xl pb-4">
             
              We walk the path with you to understand and fulfil your goals.
            </p>
            
            <Link
              href="/contact"
              className="group px-4 py-2 bg-white inline-flex justify-center items-center text-lg font-semibold border-transparent hover:bg-black hover:text-white hover:-translate-y-1.5 transition-all duration-500 rounded-full"
            >
              Free Consultation
              <span className="ms-2 -rotate-45 group-hover:rotate-0 bg-primary-purple size-9 flex items-center justify-center rounded-full transition-all duration-500">
                <i className="fa-solid fa-arrow-right text-white group-hover:text-black"></i>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
