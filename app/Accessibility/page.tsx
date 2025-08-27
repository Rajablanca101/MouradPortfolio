"use client";
import React from "react";
import useScrollToHash from "../../src/components/HeaderFooter/Footer/Hooks/useScrollToHash/useScrollToHash";

// Banner Components
import BannerElephant from "../../src/components/Banner/BannerElephant/BannerElephant";
import BannerPac from "../../src/components/Banner/BannerPac/BannerPac";
import BannerYellow from "../../src/components/Banner/BannerYellow/BannerYellow";
import ImageTextImage from "../../src/components/Text/ImageTextImage/ImageTextImage";
import BannerSeal from "../../src/components/Banner/BannerSeal/BannerSeal";

// Text Components
import TextBoxAccessibility from "../../src/components/Text/TextBoxAccessibility/TextBoxAccessibility";
import TextFocusCircle from "../../src/components/Text/TextFocus/TextFocusCircle";
import AccessibilityStandards from "../../src/components/Text/AccessibilityStandards/AccessibilityStandards";
import FunFactsAccessibility from "../../src/components/Charts/FunFactsAccessibility/FunFactsAccessibility";


const Accessibility = React.memo(function Accessibility() {
  useScrollToHash();


  return (
    <div id="main" className="accessibility-page">
      <div id="text-focus-circle">
        <TextFocusCircle />
      </div>
      {/* <div id="yellow-banner">
        <BannerYellow />
      </div> */}
      {/* <div id="text-box-accessibility">
        <TextBoxAccessibility />
      </div> */}
      <div id="banner-elephant" tabIndex={0} role="region" aria-label="Accessibility Information Section">
        <BannerElephant />
      </div>
      <div id="three-boxes" role="region" aria-label="Accessibility Certification Section">
        <BannerSeal />
      </div>
      <div>
        <AccessibilityStandards />
      </div>
 
      {/* <div id="banner-pac">
        <BannerPac />
      </div> */}
      {/* <div id="fun-facts-accessibility">
        <FunFactsAccessibility />
      </div> */}
    </div>
  );
});

export default function AccessibilityPage() {
  return <Accessibility />;
}
