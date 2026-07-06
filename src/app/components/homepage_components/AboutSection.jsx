"use client";
import Link from "next/link";
import Counter from "./Counter";
import { useEffect, useRef, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AboutSection() {
  const [visible, setVisible] = useState(false);
  const [popupVideo, setPopupVideo] = useState(""); // stores the video path
  const progressRef = useRef(null);

  useEffect(() => {
    AOS.init({ once: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (progressRef.current) {
      observer.observe(progressRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { value: "50+", label: "Years of expertise", duration: 900 },
    { value: "400M+", label: "Largest program of work", duration: 1000 },
    { value: "10,000", label: "Max program stakeholders", duration: 1100 },
    { value: "100+", label: "Delivered Projects", duration: 1200 },
  ];

  const services = [
    "Cloud and Data",
    "Digital Transformation",
    "Cybersecurity",
    "AI and Machine Learning",
    "Change Management",
    "Organisational Design",
  ];

  const valuePropositions = [
    { label: "Technology with Change Management", value: 63 },
    { label: "Cloud and Data with Operating Model", value: 55 },
    { label: "AI with Business Process Redesign", value: 34 },
    { label: "Digital Transformation with Organisational Design", value: 71 },
  ];

  return (
    <section className="pt-[450px] md:pt-20 pb-20 bg-gradient-to-r from-white to-[#eef6f3] relative">
      <div className="container mx-auto px-6 lg:px-16">
        <h2 className="font-semibold text-3xl md:text-5xl pb-10 text-center md:text-left">
          Our Experience & Impact
        </h2>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Stats */}
          <div className="w-full lg:w-[12%]">
            <ul className="space-y-6">
              {stats.map((item, idx) => (
                <li
                  key={idx}
                  data-aos="fade-up"
                  data-aos-duration={item.duration}
                  className="border-b border-gray-300 last:border-b-0 pb-3"
                >
                  <h3 className="text-3xl font-semibold text-primary">
                    <Counter value={item.value} />
                  </h3>
                  <p className="text-sm text-gray-600 mb-3">{item.label}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="w-full lg:w-[18%]">
            <p className="text-gray-700 mb-4">
              We bring proven experience across various capabilities where we
              have successfully delivered outcomes. Our core capabilities are:
            </p>
            <ul className="grid grid-cols-1 gap-3 py-5">
              {services.map((service, idx) => (
                <li
                  key={idx}
                  className="flex items-center text-gray-700"
                  data-aos="fade-up"
                >
                  <img
                    src="/assets/images/icons/check11.svg"
                    alt="check"
                    className="mr-2 w-6 h-6"
                  />
                  {service}
                </li>
              ))}
            </ul>
            <div
              className="flex flex-wrap gap-4 relative"
              data-aos="fade-right"
              data-aos-duration="1200"
            >
              <button
                onClick={() =>
                  setPopupVideo("/assets/videos/CrconiDigitalVideo1.mp4")
                }
                className="group btn btn-primary1"
              >
                More About Us
                <span className="btn-primary1-icon">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </button>
            </div>
          </div>

          {/* Center Image */}
          <div className="w-full lg:w-[27%] relative">
            <img
              src="assets/images/elements/rotate.webp"
              alt="elements4"
              width={120}
              height={120}
              className="animate-animation-rotate absolute -top-10 -right-10 z-10 hidden lg:block"
            />
            <img
              src="/assets/images/all-images/LandingPagePic3.webp"
              alt="about-img9"
              width={500}
              height={400}
              className="object-cover w-full h-auto rounded-md mix-blend-multiply relative -top-12"
            />
          </div>

          {/* Value Proposition */}
          <div className="w-full lg:w-[43%] pl-0 lg:pl-10 mt-0 sm:-mt-20">
            <h3 className="text-2xl md:text-4xl font-semibold mb-4">
              Our Unique Value Proposition
            </h3>
            <p className="text-gray-700 mb-4">
              Through decades of experience in consulting and delivery, we have
              understood and honed the value chain that best provides successful
              outcomes. Integrating and pairing the capabilities below, in
              project delivery, are the best predictors of overall value
              realisation in an organisation.
            </p>

            {/* Animated Progress Bars */}
            <div ref={progressRef} className="space-y-5 my-5">
              {valuePropositions.map((item, i) => (
                <div key={i}>
                  <div className="flex justify-between text-md mb-1">
                    <span>{item.label}</span>
                    <span className="text-gray-500">+{item.value}%</span>
                  </div>
                  <div className="w-full h-3 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-2 bg-[#433EE6] rounded-full transition-all duration-1000 ease-in-out"
                      style={{
                        width: visible ? `${item.value}%` : "0%",
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="mt-6 flex flex-wrap gap-4 relative"
              data-aos="fade-right"
              data-aos-duration="1200"
            >
              <button
                onClick={() =>
                  setPopupVideo("/assets/videos/MyVideo-1.mp4")
                }
                className="group btn btn-primary1"
              >
                Learn More
                <span className="btn-primary1-icon">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Video Popup */}
      {popupVideo && (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4">
          <div className="relative w-[80%] max-w-6xl mx-auto bg-black rounded overflow-hidden">
            <button
              onClick={() => setPopupVideo("")}
              className="absolute top-2 right-4 text-white text-3xl z-10"
            >
              <span className="btn-primary1-icon">
                <i className="fa-solid fa-close rotate-45"></i>
              </span>
            </button>
            <video
              src={popupVideo}
              autoPlay
              controls
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      )}
    </section>
  );
}
