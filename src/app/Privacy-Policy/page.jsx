"use client";
import { useState } from "react";
import Banner from "../components/common/Banner";
import HeroBanner from "../components/common/HeroBanner";
import { items, cookies } from "../components/data/policy";



export default function PrivacyPolicyPage() {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <>
      <HeroBanner title="Terms of Use" />
      <Banner
        title="Privacy Notice"
        subtitle="By accessing and using this site, you accept the Terms and Conditions
and the Privacy Policy outlined below, without limitation or qualification."
      />
      <div className="bg-gray-100 min-h-screen py-16">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* LEFT SIDEBAR */}
            <aside className="md:col-span-1">
              <div className="bg-white rounded-lg shadow p-4 sticky top-24">
                <ul className="space-y-3 text-[18px]">
                  <li>
                    <a
                      href="#terms"
                      className="text-primary-indigo font-medium"
                    >
                      1. Terms & Conditions
                    </a>
                  </li>
                  <li>
                    <a
                      href="#privacy"
                      className="text-gray-700 hover:text-primary-indigo"
                    >
                      2. Privacy Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#cookies"
                      className="text-gray-700 hover:text-primary-indigo"
                    >
                      3. Cookie Policy
                    </a>
                  </li>
                </ul>
              </div>
            </aside>

            {/* RIGHT CONTENT */}
            <main className="md:col-span-3 gap-8">
              <div className="flex flex-col gap-6">
                <section id="terms" className="bg-white rounded-lg shadow p-8">
                  <h1 className="text-3xl font-bold mb-4">
                    1. Terms and Conditions
                  </h1>
                  <p className="mb-4 text-gray-700">
                    Unless otherwise stated, the contents of this site
                    including, but not limited to, the text and images contained
                    herein, and their arrangement are the property of Crconi
                    Digital. All trademarks used or referred to in this website
                    are the property of their respective owners.
                  </p>
                  <p className="mb-6 text-gray-700">
                    Nothing contained in this site shall be construed as
                    conferring by implication, estoppel, or otherwise, any
                    license or right to any copyright, patent, trademark or
                    other proprietary interest of Crconi Digital or any third
                    party
                  </p>
                  <p className="mb-6 text-gray-700">
                    This site and the content provided in this site, including,
                    but not limited to, graphic images, audio, video, html code,
                    buttons, and text, may not be copied, reproduced,
                    republished, uploaded, posted, transmitted, or distributed
                    in any way, without the prior written consent of Crconi
                    Digital
                  </p>
                  <p className="mb-6 text-gray-700">
                    The information provided on this site is free of charge and
                    for informational purposes only and does not create a
                    business or professional services relationship between you
                    and Crconi Digital. Links on this site may lead to services
                    or sites not operated by Crconi Digital. No judgment or
                    warranty is made with respect to such other services or
                    sites and Crconi Digital takes no responsibility for such
                    other sites or services. A link to another site or service
                    is not an endorsement of that site or service. Any use you
                    make of the information provided on this site, or any site
                    or service linked to by this site, is at your own risk.
                  </p>
                </section>

                <section
                  id="privacy"
                  className="bg-white rounded-lg shadow p-8"
                >
                  <h1 className="text-3xl font-bold mb-4">2. Privacy Policy</h1>
                  <p className="mb-4 text-gray-700">
                    Crconi Digital is committed to protecting your privacy in
                    accordance with the Privacy Act 1988 (Cth) and the
                    Australian Privacy Principles (APPs). This Privacy Policy
                    outlines how we handle personal information, including what
                    data we collect, how we use it, and your rights in relation
                    to your personal information. By using our website or
                    services, you agree to this Privacy Policy.
                  </p>
                  <div
                    className="accordion accordion-wrapper"
                    id="accordionExample"
                  >
                    {items.map((item, idx) => (
                      <div
                        key={idx}
                        className="card plain accordion-item mb-2 border border-slate-200 rounded-lg overflow-hidden privacyText"
                      >
                        <div className="card-header !mb-0 !p-[0_0_1.2rem_0] !border-0 !bg-inherit">
                          <button
                            onClick={() =>
                              setOpenIndex(openIndex === idx ? -1 : idx)
                            }
                            className={`w-full text-left transition-colors duration-200 flex items-center gap-2 !text-[1.2rem] py-4 ${
                              openIndex === idx
                                ? "text-dark font-semibold font-2xl"
                                : "hover:!text-indigo-primary"
                            }`}
                            aria-expanded={openIndex === idx}
                            aria-controls={`tw-accordion-panel-${idx}`}
                            id={`tw-accordion-header-${idx}`}
                            type="button"
                          >
                            <span
                              className={`transition-transform mr-2 ${
                                openIndex === idx ? "rotate-180" : "rotate-0"
                              }`}
                            >
                              <span className="text-primary">
                                <i className="fa-solid fa-chevron-down text-base ml-2"></i>
                              </span>
                            </span>
                            {item.heading}
                          </button>
                        </div>
                        <div
                          className={`transition-all duration-300 accordion-collapse ${
                            openIndex === idx
                              ? "max-h-auto opacity-100"
                              : "max-h-0 opacity-0 pointer-events-none"
                          } overflow-hidden`}
                          id={`tw-accordion-panel-${idx}`}
                          aria-labelledby={`tw-accordion-header-${idx}`}
                        >
                          <div
                            className="text-[16px] font-normal card-body flex-[1_1_auto] pb-4 xl:!p-[0rem_0.5rem_0.25rem_2rem] lg:!p-[1rem_2.5rem_1.25rem] md:!p-[1rem_2.5rem_1.25rem] text-gray-950"
                            dangerouslySetInnerHTML={{ __html: item.body }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                <section id="cookies" className="bg-white rounded-lg shadow p-8">
                  <h1 className="text-3xl font-bold mb-4">
                    3. Cookie Policy
                  </h1>
                  <div
                    className="accordion accordion-wrapper"
                    id="accordionExample"
                  >
                    {cookies.map((item, idx) => (
                      <div
                        key={idx}
                        className="card plain accordion-item mb-2 border border-slate-200 rounded-lg overflow-hidden privacyText"
                      >
                        <div className="card-header !mb-0 !p-[0_0_1.2rem_0] !border-0 !bg-inherit">
                          <button
                            onClick={() =>
                              setOpenIndex(openIndex === idx ? -1 : idx)
                            }
                            className={`w-full text-left transition-colors duration-200 flex items-center gap-2 !text-[1.2rem] py-4 ${
                              openIndex === idx
                                ? "text-dark font-semibold font-2xl"
                                : "hover:!text-indigo-primary"
                            }`}
                            aria-expanded={openIndex === idx}
                            aria-controls={`tw-accordion-panel-${idx}`}
                            id={`tw-accordion-header-${idx}`}
                            type="button"
                          >
                            <span
                              className={`transition-transform mr-2 ${
                                openIndex === idx ? "rotate-180" : "rotate-0"
                              }`}
                            >
                              <span className="text-primary">
                                <i className="fa-solid fa-chevron-down text-base ml-2"></i>
                              </span>
                            </span>
                            {item.heading}
                          </button>
                        </div>
                        <div
                          className={`transition-all duration-300 accordion-collapse ${
                            openIndex === idx
                              ? "max-h-auto opacity-100"
                              : "max-h-0 opacity-0 pointer-events-none"
                          } overflow-hidden`}
                          id={`tw-accordion-panel-${idx}`}
                          aria-labelledby={`tw-accordion-header-${idx}`}
                        >
                          <div
                            className="text-[16px] font-normal card-body flex-[1_1_auto] pb-4 xl:!p-[0rem_0.5rem_0.25rem_2rem] lg:!p-[1rem_2.5rem_1.25rem] md:!p-[1rem_2.5rem_1.25rem] text-gray-950"
                            dangerouslySetInnerHTML={{ __html: item.body }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                
              </div>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
