"use client";

import React from "react";
import useScrollToHash from "../../src/components/HeaderFooter/Footer/Hooks/useScrollToHash/useScrollToHash";
import styles from "./page.module.css";

// Banner Components
import BannerVideo from "../../src/components/Banner/BannerVideo/BannerVideo";

// Text Components
import GradientAnimatedTextBranding from "../../src/components/Text/GradientAnimatedTextBranding/GradientAnimatedTextBranding";
import TextSkewedBranding from "../../src/components/Text/TextSkewedBranding/TextSkewedBranding";
import TextLowerThird from "../../src/components/Text/TextLowerThird/TextLowerThird";
import TheHeadingBranding from "../../src/components/Text/TheHeadingBranding/TheHeadingBranding";

// Chart Components
// import FunFactsBranding from "../../src/components/Charts/FunFactsBranding/FunFactsBranding";

// Card Components
import SwippingCards from "../../src/components/Cards/SwippingCards/DesignSwippingCards";

// SVG Components
import SVGBranding from "../../src/components/SVGS/SVGBranding/SVGBranding";
import BannerResponsive from "../../src/components/Banner/BannerResponsive/BannerResponsive";
import SVGTypo from "@/components/SVGS/SVGTypo/SVGTypo";
import TimeLineBranding from "../../src/components/Text/TimeLineBranding/TimeLineBranding";
import SkipButton from "../../src/components/UI/SkipButton/SkipButton";


const Branding = React.memo(function Branding() {
  useScrollToHash();

  return (
    <div className="branding-page">
      {/* <div id="svg-branding">
        <SVGBranding />
      </div> */}
       <div id="text-skewed-branding" tabIndex={-1} role="region" aria-label="Text Skewed Branding Section">
        <TextSkewedBranding />
      </div>
      
      <div id="timeline-ux" tabIndex={-1} role="region" aria-label="Timeline Section">
        <SkipButton href="#swipping-cards">
          Skip Timeline - Go to Design Gallery
        </SkipButton>
        <TimeLineBranding />
      </div>
      <div id="swipping-cards" tabIndex={-1} role="region" aria-label="Design Gallery Section">
        <SwippingCards />
      </div>
      {/* Target for skip gallery link */}
      <div
        id="after-gallery"
        tabIndex={-1}
        role="region"
        aria-label="Content after design gallery"
      ></div>
     
     <div tabIndex={-1} role="region" aria-label="Banner Section">
      <BannerResponsive/>
     </div>
      <div id="gradient-animated-text" tabIndex={-1} role="region" aria-label="Gradient Text Section">
        <GradientAnimatedTextBranding />
      </div>
      <div id="svg-typo" tabIndex={-1} role="region" aria-label="SVG Typography Section">
        <SVGTypo />
      </div>
      <div id="the-heading" tabIndex={-1} role="region" aria-label="Heading Section">
        <TheHeadingBranding />
      </div>
      <div id="text-lower-third" tabIndex={-1} role="region" aria-label="Text Lower Third Section">
        <TextLowerThird />
      </div>
      <div id="video-section" className={styles.videoSection} tabIndex={-1} role="region" aria-label="Video Section">
        <BannerVideo />
      </div>
      {/* <div id="fun-facts-branding" tabIndex={-1}>
        <FunFactsBranding />
      </div> */}
    </div>
  );
});

export default function BrandingPage() {
  return <Branding />;
}