import React, { Suspense } from "react";

import ContactForm from "./ContactForm";

const ContactBox = () => {
  
  return (
    <section id="contact-form" className="pb-16 md:pb-24">
      <div className="container mx-auto px-4">
       

        <div className="flex flex-wrap justify-center -mt-16">
          <div className="w-full xl:w-10/12 px-4">
            <div className="flex flex-wrap -mx-4">
              <div className="w-full lg:w-8/12 px-4 mt-12">
                <Suspense fallback={<div className="text-gray-600 font-semibold animate-pulse">Loading form...</div>}>
                  <ContactForm />
                </Suspense>
              </div>

              {/* Contact Details Column */}
              <div className="w-full lg:w-4/12 px-4 mt-12">
                <div className="space-y-8">

                  {/* <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-white text-primary-indigo">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h5 className="text-lg font-bold text-gray-800">Phone</h5>
                      <p className="text-gray-600">00 (123) 456 78 90</p>
                      <p className="text-gray-600">00 (987) 654 32 10</p>
                    </div>
                  </div> */}
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-10 h-10 flex items-center justify-center rounded-full bg-white text-primary-indigo">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h5 className="text-lg font-bold text-gray-800">
                        E-mail
                      </h5>
                      <p>
                        <a
                          href="mailto:info@crconidigital.com"
                          className="text-primary-indigo hover:underline"
                        >
                          info@crconidigital.com
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBox;
