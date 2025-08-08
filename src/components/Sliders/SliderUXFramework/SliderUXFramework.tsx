import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image"; // Next.js Image component
import { useDarkMode } from "../../Hooks/useDarkMode";
import slides2 from "./Framework.json";
import styles from "./SliderUXFramework.module.css";
import MagnifierIcon from "./Magnifier.svg"; // This will work with next.config.js setup

// Type definition for custom arrow props
interface CustomArrowProps {
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

// WCAG FIXES: Custom Arrow Components with proper accessibility
const CustomPrevArrow: React.FC<CustomArrowProps> = ({
  className,
  style,
  onClick,
}) => (
  <div
    className={`${className} ${styles.customArrow} ${styles.prevArrow}`}
    style={{ ...style }}
    onClick={onClick}
    // CRITICAL WCAG FIX: Added proper ARIA attributes for screen readers
    role="button"
    aria-label="Previous slide"
    tabIndex={0}
    // CRITICAL WCAG FIX: Added keyboard navigation support
    onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick?.();
      }
    }}
  >
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      // CRITICAL WCAG FIX: Added aria-hidden for decorative SVG
      aria-hidden="true"
    >
      <path
        d="M15 18L9 12L15 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

const CustomNextArrow: React.FC<CustomArrowProps> = ({
  className,
  style,
  onClick,
}) => (
  <div
    className={`${className} ${styles.customArrow} ${styles.nextArrow}`}
    style={{ ...style }}
    onClick={onClick}
    // CRITICAL WCAG FIX: Added proper ARIA attributes for screen readers
    role="button"
    aria-label="Next slide"
    tabIndex={0}
    // CRITICAL WCAG FIX: Added keyboard navigation support
    onKeyDown={(e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick?.();
      }
    }}
  >
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      // CRITICAL WCAG FIX: Added aria-hidden for decorative SVG
      aria-hidden="true"
    >
      <path
        d="M9 18L15 12L9 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

// Main SliderUXFramework component
const SliderUXFramework = () => {
  const [magnifierEnabled, setMagnifierEnabled] = useState(false);
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 });
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [imgDimensions, setImgDimensions] = useState({ width: 0, height: 0 });
  const [imageLoaded, setImageLoaded] = useState<{ [key: string]: boolean }>(
    {}
  );
  const isDarkMode = useDarkMode();
  // CRITICAL WCAG FIX: Added state for current slide to announce changes
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showSkipLink, setShowSkipLink] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Mount effect to prevent hydration issues
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Tab key skip link visibility management
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        setShowSkipLink(true);
      }
    };

    const handleClick = () => {
      setShowSkipLink(false);
    };

    (document as any).addEventListener("keydown", handleKeyDown);
    (document as any).addEventListener("click", handleClick);

    return () => {
      (document as any).removeEventListener("keydown", handleKeyDown);
      (document as any).removeEventListener("click", handleClick);
    };
  }, []);

  // WCAG FIXES: Focus management for skip link chain
  useEffect(() => {
    // Function to handle focus when arriving at slider section
    const handleFocus = () => {
      const sliderSection = (document as any).getElementById(
        "slider-ux-framework"
      );
      if (!sliderSection) return;

      // Check if we just arrived at the section
      if ((document as any).activeElement === sliderSection) {
        // Add glow effect class
        const wrapper = sliderSection.querySelector(
          `.${styles.componentWrapper}`
        );
        if (wrapper) {
          (wrapper as any).classList.add(styles.focusVisible);

          // Remove glow after animation and focus skip link
          setTimeout(() => {
            (wrapper as any).classList.remove(styles.focusVisible);
            const skipLink = (document as any).getElementById(
              "framework-skip-link"
            );
            if (skipLink) {
              (skipLink as any).focus();
            }
          }, 1300); // Slightly longer to see the full glow effect
        } else {
          // Fallback: just focus the skip link
          setTimeout(() => {
            const skipLink = (document as any).getElementById(
              "framework-skip-link"
            );
            if (skipLink) {
              (skipLink as any).focus();
            }
          }, 100);
        }
      }
    };

    // Listen for focus on the slider section
    const sliderSection = document.getElementById("slider-ux-framework");
    if (sliderSection) {
      (sliderSection as any).addEventListener("focus", handleFocus);

      // Also check if we just arrived here
      if ((document as any).activeElement === sliderSection) {
        handleFocus();
      }
    }

    return () => {
      if (sliderSection) {
        (sliderSection as any).removeEventListener("focus", handleFocus);
      }
    };
  }, []);

  // Auto-focus skip link when arriving from header skip link
  useEffect(() => {
    // Check if we're on the UX page
    if (
      (window as any).location.pathname === "/UX" ||
      (window as any).location.pathname === "/ux"
    ) {
      // Listen for hash changes or direct navigation
      const checkAndFocusSkipLink = () => {
        const sliderSection = (document as any).getElementById(
          "slider-ux-framework"
        );
        if (
          sliderSection &&
          (document as any).activeElement === sliderSection
        ) {
          setTimeout(() => {
            const skipLink = (document as any).getElementById(
              "framework-skip-link"
            );
            if (skipLink) {
              (skipLink as any).focus();
            }
          }, 300); // Slightly longer delay to ensure smooth scroll completes
        }
      };

      // Check on mount
      checkAndFocusSkipLink();

      // Also listen for focus events on the slider section
      const sliderSection = (document as any).getElementById(
        "slider-ux-framework"
      );
      if (sliderSection) {
        (sliderSection as any).addEventListener("focus", checkAndFocusSkipLink);
        return () => {
          (sliderSection as any).removeEventListener(
            "focus",
            checkAndFocusSkipLink
          );
        };
      }
    }
  }, []);

  const handleSkipToGallery = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Hide the skip link by blurring it
    (e.target as any).blur();

    const gallerySection = (document as any).getElementById("gallery-section");
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: "smooth", block: "start" });

      // Focus the gallery section to trigger the glow effect
      setTimeout(() => {
        // Make the section focusable and focus it
        gallerySection.setAttribute("tabindex", "-1");
        (gallerySection as any).focus();

        // The Gallery component will handle focusing its skip link
      }, 500); // Delay to ensure smooth scroll completes
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!magnifierEnabled) return;

    const elem = e.currentTarget;
    const { left, top, width, height } = elem.getBoundingClientRect();
    const x = e.pageX - left - window.pageXOffset;
    const y = e.pageY - top - window.pageYOffset;

    setMagnifierPosition({ x, y });
    setImgDimensions({ width, height });
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!magnifierEnabled) return;

    const elem = e.currentTarget;
    const { width, height } = elem.getBoundingClientRect();
    setImgDimensions({ width, height });
    setShowMagnifier(true);
  };

  const handleMouseLeave = () => {
    if (!magnifierEnabled) return;
    setShowMagnifier(false);
  };

  const handleImageLoad = (slideId: string | number) => {
    setImageLoaded((prev) => ({ ...prev, [slideId]: true }));
  };

  const settings = {
    dots: isMounted,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    accessibility: true,
    prevArrow: <CustomPrevArrow />,
    nextArrow: <CustomNextArrow />,
    // CRITICAL WCAG FIX: Added callback to track slide changes for screen readers
    beforeChange: (current, next) => setCurrentSlide(next),
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 1 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div
      id="slider-ux-framework"
      tabIndex={-1}
      className={`Main-wrapper ${styles.componentWrapper}`}
      data-theme={isDarkMode ? "dark" : "light"}
    >
      {/* Skip link - hidden until Tab is pressed */}
      {showSkipLink && (
        <a
          href="#gallery-section"
          className={styles.skipContent}
          id="framework-skip-link"
          onClick={handleSkipToGallery}
        >
          Skip to portfolio gallery
        </a>
      )}

      {/* CRITICAL WCAG FIX: Added proper heading and section structure */}
      <section aria-labelledby="ux-framework-heading">
        <h2 id="ux-framework-heading" className={styles.visuallyHidden}>
          UX Framework Slides
        </h2>

        <div className={styles.controlsContainer}>
          <div className={styles.toggleContainer}>
            <label className={styles.toggleLabel}>
              <input
                type="checkbox"
                checked={magnifierEnabled}
                onChange={(e) => {
                  const isChecked = (e.target as any).checked as boolean;
                  setMagnifierEnabled(isChecked);
                }}
                className={styles.toggleInput}
                // CRITICAL WCAG FIX: Added proper ARIA description for toggle
                aria-describedby="magnifier-description"
              />
              <span className={styles.toggleSlider}></span>
              <span className={styles.toggleText}>
                Magnifier
                <Image
                  src={MagnifierIcon}
                  // CRITICAL WCAG FIX: Added proper alt text for decorative icon
                  alt=""
                  width={40}
                  height={40}
                  className={styles.magnifierIcon}
                  // CRITICAL WCAG FIX: Added aria-hidden for decorative image
                  aria-hidden="true"
                />
              </span>
            </label>
            {/* CRITICAL WCAG FIX: Added hidden description for screen readers */}
            <span id="magnifier-description" className={styles.visuallyHidden}>
              Toggle magnifier tool to zoom in on slide images
            </span>
          </div>
        </div>

        <div
          className={styles.imageSlider}
          // CRITICAL WCAG FIX: Added proper ARIA attributes for slider
          role="region"
          aria-labelledby="ux-framework-heading"
          aria-live="polite"
          aria-atomic="false"
        >
          {/* CRITICAL WCAG FIX: Added live region for slide announcements */}
          <div
            className={styles.visuallyHidden}
            aria-live="polite"
            aria-atomic="true"
          >
            Slide {currentSlide + 1} of {slides2.length}:{" "}
            {slides2[currentSlide]?.description}
          </div>

          <Slider {...settings}>
            {slides2.map((slide, index) => {
              // Select the appropriate image based on dark mode
              const imageUrl = isDarkMode ? slide.imageDark : slide.imageLight;

              return (
                <div key={slide.id} className={styles.slide}>
                  <div className={styles.imageContainer}>
                    <div className={styles.imageWrapper}>
                      <Image
                        src={imageUrl}
                        // CRITICAL WCAG FIX: Added proper alt text that describes the content
                        alt={`UX Framework ${slide.description}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
                        onLoad={() => handleImageLoad(slide.id)}
                        onMouseMove={handleMouseMove}
                        onMouseEnter={handleMouseEnter}
                        onMouseLeave={handleMouseLeave}
                        style={{
                          cursor:
                            magnifierEnabled && showMagnifier
                              ? "crosshair"
                              : "default",
                          objectFit: "contain",
                          pointerEvents: "auto",
                          position: "absolute",
                          inset: 0,
                        }}
                        // CRITICAL WCAG FIX: Added ARIA attributes for better screen reader support
                        role="img"
                        aria-describedby={`slide-description-${slide.id}`}
                        priority={index === 0}
                        unoptimized={true}
                      />
                    </div>
                    {/* CRITICAL WCAG FIX: Added hidden description for each slide */}
                    <div
                      id={`slide-description-${slide.id}`}
                      className={styles.visuallyHidden}
                    >
                      {slide.description}
                    </div>

                    {magnifierEnabled &&
                      showMagnifier &&
                      imageLoaded[slide.id] && (
                        <>
                          <div
                            className={styles.magnifierMask}
                            style={{
                              position: "absolute",
                              left: `${magnifierPosition.x - 150}px`,
                              top: `${magnifierPosition.y - 50}px`,
                              width: "300px",
                              height: "100px",
                            }}
                            // CRITICAL WCAG FIX: Added ARIA attributes for magnifier
                            role="img"
                            aria-label="Magnifier overlay"
                            aria-hidden="true"
                          />
                          <div
                            className={styles.magnifier}
                            style={{
                              position: "absolute",
                              left: `${magnifierPosition.x - 150}px`,
                              top: `${magnifierPosition.y - 50}px`,
                              width: "300px",
                              height: "100px",
                              backgroundImage: `url(${imageUrl})`,
                              backgroundRepeat: "no-repeat",
                              backgroundSize: `${imgDimensions.width * 1.5}px ${
                                imgDimensions.height * 1.5
                              }px`,
                              backgroundPositionX: `-${
                                magnifierPosition.x * 1.5 - 150
                              }px`,
                              backgroundPositionY: `-${
                                magnifierPosition.y * 1.5 - 50
                              }px`,
                            }}
                            // CRITICAL WCAG FIX: Added ARIA attributes for magnified content
                            role="img"
                            aria-label={`Magnified view of ${slide.description}`}
                            aria-hidden="true"
                          />
                        </>
                      )}
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </section>
    </div>
  );
};

export default SliderUXFramework;