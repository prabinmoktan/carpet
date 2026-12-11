import React from "react";
import HeroSection from "./_components/HeroSection";
import Collection from "./_components/Collection";
import PrayerMat from "./_components/PrayerMat";
import Story from "./_components/Story";
import Craftmanship from "./_components/Craftmanship";
import TrustBar from "./_components/TrustBar";
import Testimonials from "./_components/Testimonials";
import Newsletter from "./_components/Newsletter";
import Contact from "./_components/Contact";

const Homepage = () => {
  return (
    <>
      <section className="flex flex-col gap-y-16 max-w-full w-full">

        <HeroSection />
        <TrustBar />
        <Collection />
        <PrayerMat />
        <Story />
        <Craftmanship />
        <Testimonials />
        <Newsletter />
        <Contact />
      </section>
    </>
  );
};

export default Homepage;