"use client";
import React, { lazy, Suspense } from "react";
import useScrollToHash from "../components/HeaderFooter/Footer/Hooks/useScrollToHash/useScrollToHash";

// Critical above-the-fold components (load immediately)
import BannerSplit from "../components/Banner/BannerSplit/BannerSplit";
import TextShadow from "../components/Text/TextShadow/TextShadow";
import TextBoxHome from "../components/Text/TextBoxHome/TextBoxHome";
import LoadingSpinner from "../components/UI/LoadingSpinner/LoadingSpinner";

// Lazy load heavy components below the fold
const BannerApps = lazy(() => import("../components/Banner/BannerApps/BannerApps"));
const BannerTextChart = lazy(() => import("../components/Banner/BannerTextChart/BannerTextChart"));
const Testimonials = lazy(() => import("../components/Text/Testimonials/Testimonials"));
const SlideInHeading = lazy(() => import("../components/Text/SlideInHeading/SlideInHeading"));

const Home = React.memo(function Home() {
  useScrollToHash(); // Add the hook to handle hash scrolling

  return (
    <div id="main" className="home-page">
      {/* Critical above-the-fold content */}
      <div id="banner-split-wheel">
        <BannerSplit />
      </div>
      <div id="text-shadow">
        <TextShadow />
      </div>
      <div id="text-box">
        <TextBoxHome />
      </div>

      {/* Below-the-fold content with lazy loading */}
      <Suspense fallback={<LoadingSpinner height="600px" message="Loading applications..." />}>
        <div id="skill-apps" style={{ marginBottom: '200px' }}>
          <BannerApps />
        </div>
      </Suspense>

      <Suspense fallback={<LoadingSpinner height="400px" message="Loading charts..." />}>
        <div id="two-comp">
          <BannerTextChart />
        </div>
      </Suspense>

      <Suspense fallback={<LoadingSpinner height="300px" message="Loading testimonials..." />}>
        <div id="testimonials">
          <SlideInHeading className="">IN THEIR OWN WORDS</SlideInHeading>
          <Testimonials />
        </div>
      </Suspense>
    </div>
  );
});

export default Home;

