"use client";

import { testimonials9 } from "../data/testimonials";

export default function Testimonials({ show = "first" }) {
  // Decide which testimonials to show
  const data =
    show === "first"
      ? testimonials9.slice(0, 4) // first 4
      : testimonials9.slice(4);   // rest after 4

  return (
    <section className="bg-white pb-8">
      <div className="container">
        <div className="itemgrid max-w-[90%] mb-[4rem] mx-auto">
          <div className="flex flex-wrap -mx-[15px] mt-[1rem] lg:mt-[-8rem] z-10 relative">
            {data.map((testimonial, index) => (
              <div
                key={index}
                className="md:w-6/12 lg:w-6/12 xl:w-3/12 flex-[0_0_auto] px-[0] lg:px-[15px] mt-[30px] max-w-full flex"
              >
                <div
                  className="flex flex-col w-full h-full p-[25px] bg-white rounded-md 
  shadow-[0_0.25rem_1.75rem_rgba(30,34,40,0.07)] 
  border-b-4 border-[#cfceea]
  transition-all duration-300 ease-in-out 
  hover:-translate-y-2 hover:shadow-lg"
                >
                  <h3 className="font-semibold mb-3 text-2xl">
                    {testimonial.heading}
                  </h3>
                  <blockquote className="text-[.9rem] leading-[1.7] relative m-0 border-0 flex-grow">
                    <p>{testimonial.text}</p>
                  </blockquote>
                </div>
              </div>
            ))}
            {/* /column */}
          </div>
          {/* /.row */}
        </div>
      </div>
    </section>
  );
}
