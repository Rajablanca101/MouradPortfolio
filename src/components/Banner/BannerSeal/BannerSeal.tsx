import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./BannerSeal.module.css";
import SkipButton from "../../UI/SkipButton/SkipButton";

const BannerSeal = () => {
  const [isPressed, setIsPressed] = useState(false);
  const [showSkipLink, setShowSkipLink] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Skip link visibility management
  useEffect(() => {
    const handleFocus = (): void => {
      setShowSkipLink(true);
    };

    const handleBlur = (): void => {
      setTimeout(() => {
        // Hide skip link if focus moved away from the section
        if (!sectionRef.current?.contains(document.activeElement)) {
          setShowSkipLink(false);
        }
      }, 100);
    };

    const handleClick = (): void => {
      setShowSkipLink(false);
    };

    if (sectionRef.current) {
      sectionRef.current.addEventListener("focus", handleFocus);
      sectionRef.current.addEventListener("blur", handleBlur);
    }
    
    document.addEventListener("click", handleClick);

    return () => {
      if (sectionRef.current) {
        sectionRef.current.removeEventListener("focus", handleFocus);
        sectionRef.current.removeEventListener("blur", handleBlur);
      }
      document.removeEventListener("click", handleClick);
    };
  }, []);

  // Skip navigation handler to AccessibilityStandards
  const handleSkipToStandards = (e: React.MouseEvent<HTMLAnchorElement>): void => {
    e.preventDefault();
    e.stopPropagation();
    
    const standardsSection = document.getElementById("accessibility-standards");
    
    if (standardsSection) {
      // Ensure the element is focusable
      standardsSection.setAttribute("tabindex", "-1");
      
      // Scroll to the element first
      standardsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Focus after a short delay to ensure scroll completes
      setTimeout(() => {
        standardsSection.focus();
        
        // Apply glow effect if available
        standardsSection.classList.add("accessibilityFocusVisible");
        
        // Remove glow after animation
        setTimeout(() => {
          standardsSection.classList.remove("accessibilityFocusVisible");
        }, 1300);
      }, 500);
    }
    
    // Hide the skip link after use
    setShowSkipLink(false);
  };

  return (
    <div 
      ref={sectionRef}
      className={styles.bannerWrapper}
      tabIndex={-1}
      role="region"
      aria-label="Accessibility Certification Information"
    >
      {/* Skip link - appears when BannerSeal is focused */}
      {showSkipLink && (
        <SkipButton
          href="#accessibility-standards"
          id="seal-skip-link"
          onClick={handleSkipToStandards}
        >
          Skip to standards
        </SkipButton>
      )}
      
      {/* Image section */}
      <div className={styles.imageSection}>
        <Image
          src="/images/ads.webp"
          alt="ADS Certification"
          className={styles.showcaseImage}
          width={400} // Add appropriate width
          height={300} // Add appropriate height
          quality={90}
        />
      </div>

      {/* Text section */}
      <div className={styles.textSection}>
        <h1 >Accessible Document Specialist</h1>
        <p className={styles.description}>
   I&rsquo;m a Certified Accessible Document Specialist (ADS) through the International Association of Accessibility Professionals (IAAP). This certification ensures your documents are remediated to the highest standards of accessibility, following WCAG and Section 508 guidelines.
        </p>
      </div>
    </div>
  );
};

export default BannerSeal;