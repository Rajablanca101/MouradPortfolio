"use client";
import React, { useState, useEffect } from "react";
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
  

  // Function to apply glow effect
  const applyGlowEffect = (element: HTMLElement): void => {
    if (!element) return;

    // Force a reflow to ensure styles are applied
    void element.offsetHeight;

    // Add classes for glow effect
    element.classList.add("accessibilityFocusVisible");

    // Remove glow after animation
    setTimeout(() => {
      element.classList.remove("accessibilityFocusVisible");
    }, 1300);
  };

  // Focus management for skip link chain (when arriving via skip link)
  useEffect(() => {
    const handleFocus = (event: Event): void => {
      const target = event.target as HTMLElement;
      
      if (target.id === "banner-elephant" || target.id === "three-boxes") {
        applyGlowEffect(target);
      }
    };

    const bannerElephantSection = document.getElementById("banner-elephant");
    const bannerSealSection = document.getElementById("three-boxes");
    
    if (bannerElephantSection) {
      bannerElephantSection.addEventListener("focus", handleFocus);
    }
    
    if (bannerSealSection) {
      bannerSealSection.addEventListener("focus", handleFocus);
    }

    return () => {
      if (bannerElephantSection) {
        bannerElephantSection.removeEventListener("focus", handleFocus);
      }
      if (bannerSealSection) {
        bannerSealSection.removeEventListener("focus", handleFocus);
      }
    };
  }, []);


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
      <div id="banner-elephant" tabIndex={-1} role="region" aria-label="Accessibility Information Section">
        <BannerElephant />
      </div>
      <div id="three-boxes" tabIndex={-1} role="region" aria-label="Accessibility Certification Section">
        <BannerSeal />
      </div>
      <div id="accessibility-standards">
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
