"use client";
import Link from 'next/link';


export default function Cta() {
  return (
    <>
    <section
  className="wrapper image-wrapper relative z-0 overflow-hidden !bg-fixed bg-no-repeat bg-[center_center] bg-cover before:content-[''] before:block before:absolute before:z-[1] before:w-full before:h-full before:left-0 before:top-0 before:bg-[rgba(30,34,40,.5)]"
>
  {/* Background Video */}
  <video
    className="absolute top-0 left-0 w-full h-full object-cover z-[-1] min-h-40 "
    autoPlay
    muted
    loop
    playsInline
  >
    <source src="/assets/videos/Video1.mp4" type="video/mp4" />
    Your browser does not support the video tag.
  </video>

  <div className="container py-[8rem] relative z-10">
    <div className="flex flex-wrap mx-[-15px] text-white">
      <div className="xl:w-6/12 lg:w-6/12 w-full flex-[0_0_auto] !px-[15px] max-w-full">
        <h2 className="text-5xl inline-flex !leading-[1.35] text-line relative align-top !tracking-[0.02rem] font-extrabold !text-white !mb-3">
          Our credentials
        </h2>
        <h3 className="xl:!text-3xl !text-[calc(1.325rem_+_0.9vw)] !leading-[1.2] font-semibold tracking-normal !mb-[1.25rem]  !text-white xxl:!pr-32">
          We have successfully delivered major outcomes across a broad range of Corporate Sector clients. Let us show you how we can unlock value in your business.
        </h3>
        <Link
          href="/contact"
          className="group px-3 py-2 bg-white text-custom-color4 inline-flex justify-center items-center text-lg font-semibold border-transparent hover:bg-black hover:text-white hover:-translate-y-1.5 transition-all duration-500 rounded-full"
        >
          Learn More
          <span className="ms-2 -rotate-45 group-hover:rotate-0 bg-primary-purple size-9 flex items-center justify-center rounded-full transition-all duration-500">
            <i className="fa-solid fa-arrow-right text-white group-hover:text-black"></i>
          </span>
        </Link>
      </div>
    </div>
  </div>
</section>
<section className="wrapper !bg-[#ffffff] angled upper-end relative border-0 before:top-[-4rem] before:content-[''] before:block before:absolute before:z-0 before:border-l-transparent before:border-r-[100vw] before:border-t-[4rem] before:border-y-transparent before:border-[#fefefe] before:border-0 before:border-solid before:right-0 after:content-[''] after:block after:absolute after:z-0 after:border-y-transparent after:border-[#fefefe] after:border-0 after:border-solid after:right-0"></section>
</>

  );
}