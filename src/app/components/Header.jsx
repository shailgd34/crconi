"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation"; // ✅ Add this import

export default function Header() {
  const [isSticky, setIsSticky] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState(null);

  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth < 1024) {
        setIsSticky(true);
      } else {
        setIsSticky(window.scrollY > 10);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const menuItems = [
    { name: "Overview", href: "/overview" },
    {
      name: "Industries",
      href: "",
      submenu: [
        { name: "Financial Services", href: "/industries/financial-services" },
        { name: "Corporates", href: "/industries/corporates" },
        { name: "Not For Profits", href: "/industries/not-for-profits" },
        {
          name: "Government – Federal and State",
          href: "/industries/govt-federal-and-state",
        },
        {
          name: "Telecommunications & Media",
          href: "/industries/telecommunications-and-media",
        },
        {
          name: "Defence and National Security",
          href: "/industries/defence-and-national-security",
        },
      ],
    },
    {
      name: "Capabilities",
      href: "",
      submenu: [
        {
          name: "Digital and Operational Transformation",
          href: "/capabilities/digital-and-operational-transformation",
        },
        {
          name: "Artificial Intelligence Solutions",
          href: "/capabilities/artificial-intelligence-solutions",
        },
        {
          name: "Finance and Risk Consulting",
          href: "/capabilities/finance-and-risk-consulting",
        },
        {
          name: "Strategy, Advisory and Innovation",
          href: "/capabilities/strategy-advisory-and-innovation",
        },
        {
          name: "Technology, Data and Insights",
          href: "/capabilities/technology-data-and-insights",
        },
        {
          name: "Workforce and Organisational Design",
          href: "/capabilities/workforce-and-organisational-design",
        },
      ],
    },
    { name: "Insights", href: "/insights" },
    { name: "About Us", href: "/about-us" },
    { name: "Careers", href: "/careers" },
  ];

  return (
    <>
      <header
        id="navbar"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isSticky ? "bg-white shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="flex h-[80px] items-center justify-center py-3">
          <div className="container">
            <div className="flex items-center justify-between gap-4">
              <div className="flex shrink-0">
                <Link href="/">
                  <img
                    src="/assets/images/logo/ResponsiveLogo.webp"
                    alt="logo"
                    className="h-16"
                  />
                </Link>
              </div>

              <div className="hidden lg:flex items-center justify-end gap-6">
                {menuItems.map(({ name, href, submenu }) => (
                  <div className="relative group" key={name}>
                    <Link
                      href={href || "#"}
                      className={`inline-flex items-center gap-2 text-sm lg:text-lg font-medium py-2 px-4 rounded-lg transition-all duration-300 hover:text-custom-color5 ${
                        isSticky ? "text-dark" : "text-white"
                      } ${pathname === href ? "text-custom-color5" : "text-dark"}`}
                    >
                      {name}
                      {submenu && (
                        <i
                          className={`fa-solid fa-chevron-down text-xs transition-transform duration-300 group-hover:rotate-180 ${
                            isSticky ? "text-dark" : "text-dark"
                          }`}
                        ></i>
                      )}
                    </Link>
                    {submenu && (
                      <div className="absolute left-0 top-full min-w-[21rem] bg-white rounded-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible duration-300 z-50 shadow-xl transition-[margin,opacity] mt-4 py-4 px-2">
                        <ul className="py-2 relative flex flex-col gap-3">
                          {submenu.map((item) => (
                            <li key={item.name}>
                              <Link
                                href={item.href}
                                className={`text-lg rounded-lg py-5 px-3 relative transition-all duration-300 hover:ps-6 hover:text-primary-indigo before:absolute before:h-[25px] before:w-[3px] before:-start-2 before:bg-primary-indigo before:opacity-0 hover:before:start-1 hover:before:opacity-100 ${
                                  pathname === item.href
                                    ? "text-primary-indigo before:opacity-100 before:start-1 ps-6 font-semibold"
                                    : ""
                                }`}
                              >
                                {item.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-x-4">
                <Link
                  href="/contact"
                  className="group btn btn-primary1 max-lg:hidden"
                >
                  Contact Us
                  <span className="btn-primary1-icon">
                    <i className="fa-solid fa-arrow-right"></i>
                  </span>
                </Link>

                <Link
                  href="https://www.linkedin.com/company/crconi-digital/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group btn btn-primary1 size-12 !p-0 rounded-full flex items-center justify-center"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-indigo"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.327-.026-3.037-1.849-3.037-1.853 0-2.136 1.446-2.136 2.939v5.667H9.354V9h3.413v1.561h.049c.476-.899 1.637-1.849 3.37-1.849 3.599 0 4.262 2.368 4.262 5.451v6.289zM5.337 7.433c-1.144 0-2.069-.926-2.069-2.069s.925-2.068 2.069-2.068c1.144 0 2.069.925 2.069 2.068s-.925 2.069-2.069 2.069zm1.777 13.019H3.561V9h3.553v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                  </svg>
                </Link>

                <button
                  onClick={() => setMobileMenuOpen(true)}
                  className="lg:hidden text-primary-indigo"
                  aria-label="Open mobile menu"
                >
                  <i className="fa-solid fa-bars text-2xl" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      <div
        className={`fixed inset-y-0 left-0 z-40 w-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        } lg:hidden`}
      >
        <div className="flex justify-between items-center p-6 border-b pb-0">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setOpenSubMenu(null);
              router.push("/");
            }}
          >
            <img
              src="/assets/images/logo/crconidigital.png"
              alt="logo"
              className="h-20"
            />
          </button>

          <button
            onClick={() => setMobileMenuOpen(false)}
            className="text-primary-indigo bg-white p-2 rounded-md shadow-md"
            aria-label="Close mobile menu"
          >
            <i className="fa-solid fa-xmark text-xl" />
          </button>
        </div>

        <nav className="flex flex-col gap-2 p-6">
          {menuItems.map(({ name, href, submenu }) => (
            <div key={name}>
              <div className="flex justify-between items-start">
                <Link
                  href={href || "#"}
                  className={`block text-xl text-dark hover:text-primary-indigo py-1 px-1 rounded ${
                    pathname === href
                      ? "max-lg:bg-gray-400 max-lg:font-semibold max-lg:text-primary-indigo"
                      : ""
                  }`}
                  onClick={() => {
                    if (!submenu) setMobileMenuOpen(false);
                  }}
                >
                  {name}
                </Link>
                {submenu && (
                  <button
                    onClick={() =>
                      setOpenSubMenu(openSubMenu === name ? null : name)
                    }
                    className="text-xl text-primary-indigo"
                  >
                    <i
                      className={`fa-solid ${openSubMenu === name ? "fa-minus" : "fa-plus"} text-2xl`}
                    />
                  </button>
                )}
              </div>
              {submenu && openSubMenu === name && (
                <div className="ml-2 mt-1 flex flex-col gap-1">
                  {submenu.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`text-gray-700 py-1 hover:text-primary-indigo text-xl rounded ${
                        pathname === item.href
                          ? "max-lg:bg-gray-100 max-lg:font-semibold max-lg:text-primary-indigo"
                          : ""
                      }`}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      - {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <button
          onClick={() => {
            setMobileMenuOpen(false);
            setOpenSubMenu(null);
            router.push("/contact");
          }}
          className="group btn btn-primary1 ml-6"
        >
          Contact Us
          <span className="btn-primary1-icon">
            <i className="fa-solid fa-arrow-right"></i>
          </span>
        </button>
      </div>
    </>
  );
}
