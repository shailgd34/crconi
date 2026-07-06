"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import AOS from "aos";
import "aos/dist/aos.css";
import { fetchPageContents } from "@/services/api/pageContent";

import AboutSection from "./components/homepage_components/AboutSection";
import CaseStudySection from "./components/homepage_components/CaseStudySection";

const HeroSlider = dynamic(() => import("./components/homepage_components/HeroSlider"), {
  ssr: false,
});
import WorkProcessSection from "./components/homepage_components/WorkProcessSection";
import BlogSection from "./components/homepage_components/BlogSection";
import CTASection from "./components/homepage_components/CTASection";

// ✅ Client-only load for mobile component
const HeroSliderMobile = dynamic(() => import("./components/homepage_components/HeroSliderMobile"), {
  ssr: false,
});

export default function Home() {
  const [pageContents, setPageContents] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 800,
      offset: 100,
    });

    const loadData = async () => {
      try {
        const res = await fetchPageContents();
        setPageContents(res);
      } catch (err) {
        console.error("Error fetching homepage contents:", err);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

  return (
    <main className="font-sans">
      {/* Desktop & Tablet */}
      <div className="hidden sm:block">
        <HeroSlider pageContents={pageContents} isLoading={isLoading} />
      </div>

      {/* Mobile Only */}
      <div className="block sm:hidden">
        <HeroSliderMobile pageContents={pageContents} isLoading={isLoading} />
      </div>

      <AboutSection />
      <CaseStudySection />
      <WorkProcessSection />
      <BlogSection limit={6} />
      <CTASection />
    </main>
  );
}
