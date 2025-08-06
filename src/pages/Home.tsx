"use client";
import React from "react";
import useScrollToHash from "./../components//HeaderFooter/Footer/Hooks/useScrollToHash/useScrollToHash"; // Adjust path as needed

// Banner Components
import BannerScalling from "../components/Banner/BannerScalling/BannerScalling";
import BannerApps from "../components/Banner/BannerApps/BannerApps";
import BannerSplit from "../components/Banner/BannerSplit/BannerSplit";

// Text Components
import DynamicBoxHome from "../components/Text/DynamicBoxHome/DynamicBoxHome";
// import SlideInHeading from "../components/Text/SlideInHeading/SlideInHeading";
import Testimonials from "../components/Text/Testimonials/Testimonials";
import TextBoxHome from "../components/Text/TextBoxHome/TextBoxHome";
import TextShadow from "../components/Text/TextShadow/TextShadow";
import SlideInHeading from "../components/Text/SlideInHeading/SlideInHeading";

// Chart Components
import FunFactsDesign from "../components/Charts/FunFactsDesign/FunFactsDesign";

// Other Components
import BannerTextChart from "../components/Banner/BannerTextChart/BannerTextChart";

const Home = React.memo(function Home() {
  useScrollToHash(); // Add the hook to handle hash scrolling

  return (
    <div id="main" className="home-page">
      <div id="banner-split-wheel">
        <BannerSplit />
      </div>
      <div id="text-box">
        <TextBoxHome />
      </div>
      <div id="lazy-image-two">
        <BannerScalling />
      </div>
      <div id="dynamic-box">
        <DynamicBoxHome />
      </div>
      <div id="text-shadow">
        <TextShadow />
      </div>
      <div id="skill-apps">
        <BannerApps />
      </div>
      <div id="two-comp">
        <BannerTextChart />
      </div>

      <div id="testimonials">
        <SlideInHeading className="">IN THEIR OWN WORDS</SlideInHeading>
        <Testimonials />
      </div>
      <div id="fun-facts-design">
        <FunFactsDesign />
      </div>
    </div>
  );
});

export default Home;
