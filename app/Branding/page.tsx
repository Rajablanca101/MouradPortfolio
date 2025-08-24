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


const Branding = React.memo(function Branding() {
  useScrollToHash();

  return (
    <div className="branding-page">
      {/* <div id="svg-branding">
        <SVGBranding />
      </div> */}
       <div id="text-skewed-branding">
        <TextSkewedBranding />
      </div>
      <div id="timeline-ux">
        <TimeLineBranding />
      </div>
      <div id="swipping-cards">
        <SwippingCards />
      </div>
      {/* Target for skip gallery link */}
      <div
        id="after-gallery"
        role="region"
        aria-label="Content after design gallery"
      ></div>
     
     <div>

      <BannerResponsive/>
     </div>
      <div id="gradient-animated-text">
        <GradientAnimatedTextBranding />
      </div>
      <div id="svg-typo">
        <SVGTypo />
      </div>
      <div id="the-heading">
        <TheHeadingBranding />
      </div>
      <div id="text-lower-third">
        <TextLowerThird />
      </div>
      <div id="video-section" className={styles.videoSection}>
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