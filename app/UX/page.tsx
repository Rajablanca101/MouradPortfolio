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
import TimeLineBranding from "../../src/components/Text/TimeLineBranding/TimeLineBranding";
import TheHeadingUX from "../../src/components/Text/TheHeadingUX/TheHeadingUX";
import PDFDownload from "../../src/components/PDFDownload/PDFDownload";

const UX = React.memo(function UX() {
  useScrollToHash();

  return (
    <div className="ux-page">
      <div id="svg-ux-comp">
        <SVGUXComp />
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
      <div id="timeline">
        <TimeLineBranding />
      </div>
      <div id="pdf-download">
        <PDFDownload />
      </div>
      <div id="the-heading-ux">
        <TheHeadingUX />
      </div>
      <div id="gallery">
        <Gallery />
      </div>
      <div id="slider-phone-right">
        <SliderPhoneRight />
      </div>
      <div id="slider-phone-left">
        <SliderPhoneLeft />
      </div>
      <div id="ux-analytics">
        <FanFactsUX />
      </div>
    </div>
  );
});

export default function UXPage() {
  return <UX />;
}
