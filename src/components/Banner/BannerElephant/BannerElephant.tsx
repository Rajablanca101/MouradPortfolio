
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./BannerElephant.module.css";
import imgElephant from "./Elephant.svg";
import SkipButton from "../../UI/SkipButton/SkipButton";

declare const IntersectionObserver: any;

const HighlightedText = ({ text, isDarkMode }: { text: string; isDarkMode: boolean }) => {
  const wordsToHighlight = [
    { word: "ARIA roles", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "keyboard accessibility", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "semantic HTML", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "color contrast", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "graphs", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "images", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "visual", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "hearing", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "physical", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "motor", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "cognitive or learning impairment", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "flashing content", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "(ADA)", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "Section 508", color: isDarkMode ? "#b3c3ff" : "#6276cc" },
    { word: "(WCAG)", color: isDarkMode ? "#b3c3ff" : "#6276cc" }
  ];

  const createRegexPattern = () => {
    const escapedWords = wordsToHighlight.map(({ word }) => 
      word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    return new RegExp(`(${escapedWords.join('|')})`, 'gi');
  };

  const parts = text.split(createRegexPattern());

  return (
    <>
      {parts.map((part, index) => {
        const matchedWord = wordsToHighlight.find(
          ({ word }) => word.toLowerCase() === part.toLowerCase()
        );
        
        if (matchedWord) {
          return (
            <span key={index} style={{ color: matchedWord.color }}>
              {part}
            </span>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
};

export default function BannerElephant({ imageAlt = "Elephant illustration" }) {
  const [isVisible, setIsVisible] = useState(false);
  const [showSkipLink, setShowSkipLink] = useState(false);
  const isDarkMode = useDarkMode();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!IntersectionObserver) return;

    const observer = new IntersectionObserver(
      ([entry]: any[]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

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

  // Skip navigation handler to BannerSeal
  const handleSkipToSeal = (e: React.MouseEvent<HTMLAnchorElement>): void => {
    console.log("BannerElephant skip button clicked");
    e.preventDefault();
    e.stopPropagation();
    
    const bannerSealSection = document.getElementById("three-boxes");
    console.log("Found three-boxes element:", bannerSealSection);
    
    if (bannerSealSection) {
      console.log("Current focused element before navigation:", document.activeElement);
      
      // Ensure the element is focusable
      bannerSealSection.setAttribute("tabindex", "-1");
      
      // Mark that we're navigating from BannerElephant to prevent Footer interference
      (window as any).navigatingFromElephant = true;
      console.log("Set navigatingFromElephant flag");
      
      // Focus first, then scroll
      bannerSealSection.focus();
      console.log("Focused three-boxes, active element:", document.activeElement);
      
      bannerSealSection.scrollIntoView({ behavior: "smooth", block: "start" });
      console.log("Scrolled to three-boxes");
      
      // Apply glow effect
      bannerSealSection.classList.add("accessibilityFocusVisible");
      
      setTimeout(() => {
        console.log("Removing glow and clearing flag");
        bannerSealSection.classList.remove("accessibilityFocusVisible");
        // Clear the navigation flag
        delete (window as any).navigatingFromElephant;
        console.log("Final focused element:", document.activeElement);
      }, 1300);
    } else {
      console.error("Could not find three-boxes element!");
    }
    
    // Hide the skip link after use
    setShowSkipLink(false);
  };

  return (
    <main
      ref={sectionRef}
      className={styles.section}
      role="main"
      aria-label="Accessibility compliance information"
      data-theme={isDarkMode ? "dark" : "light"}
      tabIndex={-1}
    >
      {/* Skip link - appears when BannerElephant is focused */}
      {showSkipLink && (
        <SkipButton
          href="#three-boxes"
          id="elephant-skip-link"
          onClick={handleSkipToSeal}
        >
          Skip to Certificate
        </SkipButton>
      )}
      <div className={styles.content}>
        <h1 aria-level={2}>
          It&rsquo;s Time to Address the Elephant in the Room
        </h1>
        <p className="paragraph">
          <HighlightedText text="Whether you're working with a webpage, Word document, PowerPoint presentation, or PDF, accessibility is the key to effective communication with all audiences." isDarkMode={isDarkMode} />
          <br />
          <br />
          <HighlightedText text="To create inclusive and compliant designs, it's important to understand standards such as the Americans with Disabilities Act (ADA), Section 508, and the Web Content Accessibility Guidelines (WCAG)." isDarkMode={isDarkMode} />
          <br />
          <br />
          <HighlightedText text="This includes the proper use of ARIA roles, ensuring keyboard accessibility, employing semantic HTML elements, maintaining sufficient color contrast, and using visuals like graphs and images appropriately—all while respecting the needs of users with visual, hearing, physical, motor, and cognitive or learning impairments, as well as those sensitive to flashing content." isDarkMode={isDarkMode} />
        </p>
      </div>
      <div
        className={`${styles.imageWrapper} ${isVisible ? styles.visible : ""}`}
      >
        <Image
          src={imgElephant}
          alt=""
          className={styles.image}
          role="presentation"
          aria-hidden="true"
          style={{
            width: "100%",
            height: "auto",
          }}
          width={600} // Set actual width of your image
          height={400} // Set actual height of your image
          priority={false}
          quality={90}
        />
      </div>
    </main>
  );
}
