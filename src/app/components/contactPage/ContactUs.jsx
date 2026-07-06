import React from 'react'

const ContactUs = () => {
  return (
    <section className="bg-gray-800 text-white">
        <div className="container mx-auto text-center pt-20 lg:pt-20 pb-52">
          <div className="flex flex-wrap justify-center">
            <div className="w-full sm:w-10/12 md:w-8/12 lg:w-8/12 xl:w-8/12 px-4">
              <h1 className="text-3xl md:text-3xl lg:text-4xl font-semibold leading-tight mb-3">
                Thank you for your interest in Crconi Digital.
              </h1>
              <p className="text-lg md:text-[20px] font-medium leading-relaxed md:px-10 mb-4 text-white">
                Please reach out to us from our contact form below
to ask a question or request information about our services.
We will respond promptly as per your request.
              </p>
            </div>
          </div>
        </div>
      </section>
  )
}

export default ContactUs;