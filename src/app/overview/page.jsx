"use client";

import OverviewBanner from "../components/Overview_Components/01OverviewBanner";
import Overview_Whoweare from "../components/Overview_Components/02Overview_Whoweare";
import WhatWeDoOverview from "../components/Overview_Components/03Overview_what";
import ExperienceSection from "../components/Overview_Components/04OverView_Experiences";
import OverviewCta from "../components/Overview_Components/Overview_Cta";
import Facts from "../components/Overview_Components/Overview_facts";
import Cta from "../components/Overview_Components/Overview_video";
import Testimonials from "../components/Overview_Components/Testimonials";


const overview = () => {
  return (
    <>
    <OverviewBanner/>
    <Overview_Whoweare/>
    <WhatWeDoOverview/>
    <Cta/>
    <ExperienceSection/>
    <Facts/>
    <Testimonials show="first" />
    <OverviewCta/>
    </>
  )
}

export default overview;