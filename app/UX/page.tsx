"use client";
import React from "react";
import useScrollToHash from "../../src/components/HeaderFooter/Footer/Hooks/useScrollToHash/useScrollToHash";

// Import UX-related components
import SVGUXComp from "../../src/components/SVGS/SVGUX/SVGUXComp";
// import SliderUXFrameworkNew from "../../src/components/Sliders/SliderUXFramework/SliderUXFrameworkNew";
import FanFactsUX from "../../src/components/Charts/FanFactsUX/Dashboard";
import SliderPhoneLeft from "../../src/components/Sliders/SliderPhoneLeft/SliderPhoneLeft";
import SliderPhoneRight from "../../src/components/Sliders/SliderPhoneRight/SliderPhoneRight";
// import DynamicBoxUX from "../../src/components/Text/DynamicBoxUX/DynamicBoxUX";
import TextSkewedux from "../../src/components/Text/TextSkewedux/TextSkewedux";
import Gallery from "../../src/components/Cards/Gallery/Gallery";
import TheHeadingUX from "../../src/components/Text/TheHeadingUX/TheHeadingUX";
import PDFDownload from "../../src/components/PDFDownload/PDFDownload";
import Timeline from "../../src/components/Text/Timeline/Timeline";

const UX = React.memo(function UX() {
  useScrollToHash();

  return (
    <div className="ux-page">
      <div id="svg-ux-comp">
        <SVGUXComp />
      </div>

      <div id="timeline" tabIndex={-1} role="region" aria-label="Timeline Section">
        <Timeline />
      </div>

      {/* <div id="slider-ux-framework">
        <SliderUXFrameworkNew />
      </div> */}
      {/* <div id="text-skewed-ux">
        <TextSkewedux />
      </div> */}
      {/* <div id="dynamic-box-ux">
        <DynamicBoxUX />
      </div> */}
      <div id="pdf-download">
        <PDFDownload />
      </div>
      <div id="the-heading-ux">
        <TheHeadingUX />
      </div>
      <div id="gallery">
        <Gallery />
      </div>
      <div id="slider-phone-right" tabIndex={-1} role="region" aria-label="Phone Slider Right Section">
        <SliderPhoneRight />
      </div>
      <div id="slider-phone-left" tabIndex={-1} role="region" aria-label="Phone Slider Left Section">
        <SliderPhoneLeft />
      </div>
      <div id="ux-analytics" tabIndex={-1} role="region" aria-label="UX Analytics Section">
        <FanFactsUX />
      </div>
    </div>
  );
});

export default function UXPage() {
  return <UX />;
}
