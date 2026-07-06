import React from 'react'
import HeroBanner from '../components/CareersComponents/HeroBanner';
import VideoSection from '../components/CareersComponents/VideoSection';
import OfferSection from '../components/CareersComponents/OfferSection';
import BgImage from '../components/CareersComponents/BgImage';
import ExperienceSection from '../components/Overview_Components/04OverView_Experiences';
import CareersContact from '../components/CareersComponents/CareersContact';

const page = () => {
  return (
    <>
    <HeroBanner />
    <VideoSection />
    <OfferSection />
    <BgImage />
    <ExperienceSection/>
    <CareersContact/>
    </>
  )
}

export default page;