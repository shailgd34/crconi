"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function Footer() {
  const [email, setEmail] = useState("");
  const router = useRouter();

  useEffect(() => {
    const backToTop = document.getElementById("back-to-top");
    const progressRing = document.getElementById("progress-ring");

    if (!backToTop || !progressRing) return;

    const radius = progressRing.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;

    progressRing.style.strokeDasharray = `${circumference}`;
    progressRing.style.strokeDashoffset = `${circumference}`;

    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const documentHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollPosition / documentHeight;
      const offset = circumference - progress * circumference;

      progressRing.style.strokeDashoffset = offset;

      if (scrollPosition > 100) {
        backToTop.classList.remove("opacity-0", "invisible", "translate-y-4");
        backToTop.classList.add("opacity-100", "visible", "translate-y-0");
      } else {
        backToTop.classList.remove("opacity-100", "visible", "translate-y-0");
        backToTop.classList.add("opacity-0", "invisible", "translate-y-4");
      }
    };

    window.addEventListener("scroll", handleScroll);

    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Initial trigger
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email.trim() === "") {
      toast.error("Email is required.");
      return;
    }

    if (!emailRegex.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }

    router.push(`/contact?email=${encodeURIComponent(email)}#contact-form`);
  };
  return (
    <>
      <footer className="bg-white/20">
        <div className="container">
          <div className="grid md:grid-cols-12 md:grid-rows-1 grid-cols-1 gap-6 pt-8 xl:pt-20 pb-14 border-b">
            {/* Logo and Social */}
            <div className="xl:col-span-3 md:col-span-5">
              <div>
                <Link href="/" className="block">
                  <img
                    src="/assets/images/logo/ResponsiveLogo.webp"
                    alt="logo"
                    width={200}
                    height={100}
                  />
                </Link>
              </div>
            </div>

            {/* Quick Links */}
            <div className="xl:col-span-2 md:col-span-3 xl:col-start-4">
              <h3 className="text-2xl font-semibold mb-4">Quick Links</h3>
              <ul className="ps-2">
                {[
                  { name: "Overview", href: "/overview" },
                  // { name: "Industries", href: "/industries" },
                  // { name: "Capabilities", href: "/capabilities" },
                  { name: "Insights", href: "/insights" },
                  { name: "About Us", href: "/about-us" },
                  { name: "Careers", href: "/careers" },
                ].map((item, i) => (
                  <li key={i} className="mb-2">
                    <Link
                      href={item.href}
                      className="hover:ps-2 text-slate-700 hover:text-primary-indigo transition-all duration-[400ms]"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="xl:col-span-3 md:col-span-4 xl:col-start-6">
              <h3 className="text-2xl font-semibold mb-4">Get in touch</h3>
              <ul className="max-w-[90%]">
                <li className="mb-4">
                  <a
                    href="mailto:info@crconidigital.com"
                    className="group flex items-center gap-2 text-slate-700 hover:text-primary-indigo transition-all duration-[400ms]"
                  >
                    <i className="fa-solid fa-envelope text-[#090B0E] group-hover:text-primary-indigo transition-all duration-[400ms]"></i>
                    <span>info@crconidigital.com</span>
                  </a>
                </li>
                <li className="mb-4">
                  <Link
                    href="https://www.crconidigital.com"
                    className="group flex items-center gap-2 text-slate-700 hover:text-primary-indigo transition-all duration-[400ms]"
                  >
                    <i className="fa-solid fa-globe text-[#090B0E] group-hover:text-primary-indigo transition-all duration-[400ms]"></i>
                    <span>www.crconidigital.com</span>
                  </Link>
                </li>
                <li className="mb-4 text-center flex ml-14">
                  <Link
                    href="https://www.linkedin.com/company/crconi-digital/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group btn btn-primary1 size-12 !p-0 rounded-full flex items-center justify-center transition-all duration-[400ms] hover:-translate-y-1.5"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="text-indigo transition-all duration-[400ms]"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.026-3.037-1.849-3.037-1.853 0-2.136 1.446-2.136 2.939v5.667H9.354V9h3.413v1.561h.049c.476-.899 1.637-1.849 3.37-1.849 3.599 0 4.262 2.368 4.262 5.451v6.289zM5.337 7.433c-1.144 0-2.069-.926-2.069-2.069s.925-2.068 2.069-2.068c1.144 0 2.069.925 2.069 2.068s-.925 2.069-2.069 2.069zm1.777 13.019H3.561V9h3.553v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                    </svg>
                  </Link>{" "}
                </li>
              </ul>
            </div>

            {/* Newsletter */}
            <div className="xl:col-span-4 md:col-span-12 xl:col-start-9">
              <h3 className="text-2xl font-semibold mb-4">
                Connect with us for tailored insights.
              </h3>
              <form
                onSubmit={handleSubmit}
                className="flex flex-wrap sm:gap-0 gap-3"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter Your email"
                  className="flex-grow bg-white py-3 ps-4 pe-14 border border-gray-200 rounded-full focus:border-text-primary-indigo focus:ring-0 disabled:opacity-50 disabled:pointer-events-none"
                />
                <button
                  type="submit"
                  className="group btn btn-primary1 sm:-ml-12"
                >
                  Connect
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="sub-footer border-t">
          <div className="container flex items-center justify-between flex-wrap gap-2 py-6">
            <p>
              <Link href="#">
                ©2026 Crconi Digital. All Rights Reserved.{" "}
              </Link>
            </p>
            <ul className="flex gap-4">
              <li>
                <Link
                  href="/Terms_Conditions"
                  className="hover:text-primary-indigo font-semibold transition-all duration-[400ms]"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  href="/Privacy-Policy"
                  className="hover:text-primary-indigo font-semibold transition-all duration-[400ms]"
                >
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <div
        id="back-to-top"
        className="z-60 fixed bottom-8 end-8 w-14 h-14 rounded-full flex items-center justify-center transition-opacity duration-300 ease-in-out transform cursor-pointer opacity-0 invisible translate-y-4 hover:shadow-gray-300 hover:shadow-[0px_0px_10px_0px] bg-white/30"
      >
        <svg
          className="w-full h-full"
          viewBox="0 0 36 36"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle
            className="stroke-white/50"
            cx="18"
            cy="18"
            r="16"
            fill="none"
            strokeWidth="1"
          />
          <circle
            id="progress-ring"
            className="stroke-black"
            cx="18"
            cy="18"
            r="16"
            fill="none"
            strokeWidth="1"
            strokeDasharray="100"
            strokeDashoffset="100"
          />
        </svg>
        <i className="fa-solid fa-arrow-up-long absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2"></i>
      </div>
    </>
  );
}
