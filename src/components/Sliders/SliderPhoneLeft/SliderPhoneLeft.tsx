import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useDarkMode } from "../../Hooks/useDarkMode";
import SkipButton from "../../UI/SkipButton/SkipButton";
import oceaniaData from "./OceaniaPrototypeScan.json";
import styles from "./SliderPhoneLeft.module.css";

// Type definitions
interface OceaniaDataItem {
  id: string | number;
  title: string;
  category: string;
  image: string;
  description: string;
}

interface ImageItem {
  id: string | number;
  title: string;
  category: string;
  src: string;
  alt: string;
  description: string;
}

const SliderPhoneLeft: React.FC = () => {
  const isDarkMode = useDarkMode();

  // Type the oceaniaData properly
  const images: ImageItem[] = (oceaniaData as OceaniaDataItem[]).map(
    (item) => ({
      id: item.id,
      title: item.title,
      category: item.category,
      src: item.image,
      alt: item.title,
      description: item.description,
    })
  );

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [imageError, setImageError] = useState<boolean>(false);
  const [showSkipLink, setShowSkipLink] = useState<boolean>(false);

  // Tab key skip link visibility management
  useEffect(() => {
    setShowSkipLink(false);

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Tab") {
        setShowSkipLink(true);
      }
    };

    const handleClick = (): void => {
      setShowSkipLink(false);
    };

    const handleVisibilityChange = (): void => {
      if (document.visibilityState === "visible") {
        setShowSkipLink(false);
      }
    };

    const handleWindowFocus = (): void => {
      setShowSkipLink(false);
    };

    (document as any).addEventListener("keydown", handleKeyDown);
    (document as any).addEventListener("click", handleClick);
    (document as any).addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
    (window as any).addEventListener("focus", handleWindowFocus);

    return () => {
      (document as any).removeEventListener("keydown", handleKeyDown);
      (document as any).removeEventListener("click", handleClick);
      (document as any).removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
      (window as any).removeEventListener("focus", handleWindowFocus);
    };
  }, []);

  // Focus management for skip link chain (when arriving via skip link)
  useEffect(() => {
    const handleFocus = (): void => {
      const sliderSection = (document as any).getElementById(
        "slider-phone-left"
      );
      if (!sliderSection) return;

      if ((document as any).activeElement === sliderSection) {
        applyGlowEffect(sliderSection);
      }
    };

    const sliderSection = (document as any).getElementById("slider-phone-left");
    if (sliderSection) {
      (sliderSection as any).addEventListener("focus", handleFocus);
    }

    return () => {
      if (sliderSection) {
        (sliderSection as any).removeEventListener("focus", handleFocus);
      }
    };
  }, []);

  // Function to apply glow effect
  const applyGlowEffect = (element: HTMLElement): void => {
    if (!element) return;

    const layoutDiv = (element.querySelector(`.${styles.layout}`) ||
      element) as HTMLElement;

    if (!layoutDiv) return;

    // Force a reflow to ensure styles are applied
    void layoutDiv.offsetHeight;

    // Add classes for glow effect
    (layoutDiv as any).classList.add(styles.focusVisible);
    (layoutDiv as any).classList.add("sliderLeftFocusVisible");

    // Make the main element focusable
    element.setAttribute("tabindex", "-1");

    // Remove glow and focus skip link after animation
    setTimeout(() => {
      (layoutDiv as any).classList.remove(styles.focusVisible);
      (layoutDiv as any).classList.remove("sliderLeftFocusVisible");

      const skipLink = (document as any).getElementById(
        "slider-left-skip-link"
      );
      if (skipLink) {
        (skipLink as any).focus();
      }
    }, 1300);
  };

  const changeSlide = useCallback(
    (direction: number): void => {
      const newIndex = currentIndex + direction;
      if (newIndex >= 0 && newIndex < images.length) {
        setCurrentIndex(newIndex);
        setImageError(false); // Reset error state on slide change
      }
    },
    [currentIndex, images.length]
  );

  const goToSlide = (index: number): void => {
    setCurrentIndex(index);
    setImageError(false); // Reset error state on slide change
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "ArrowLeft") changeSlide(-1);
      if (e.key === "ArrowRight") changeSlide(1);
    };

    (document as any).addEventListener("keydown", handleKeyDown);
    return () =>
      (document as any).removeEventListener("keydown", handleKeyDown);
  }, [changeSlide]);

  const currentImage = images[currentIndex];

  // Enhanced skip link handler to footer section
  const handleSliderSkip = (e: React.MouseEvent<HTMLAnchorElement>): void => {
    e.preventDefault();

    const target = e.currentTarget as HTMLAnchorElement;
    (target as any).blur();

    const footerSection = (document as any).getElementById("footer-section");
    if (footerSection) {
      footerSection.scrollIntoView({ behavior: "smooth", block: "start" });

      setTimeout(() => {
        (footerSection as any).focus();
      }, 500);
    }
  };

  // Image error handler
  const handleImageError = (): void => {
    setImageError(true);
  };

  return (
    <div
      id="slider-phone-left"
      tabIndex={-1}
      className={styles.layout}
      data-theme={isDarkMode ? "dark" : "light"}
    >
      {/* Skip link - hidden until Tab is pressed */}
      {showSkipLink && (
        <SkipButton
          href="#footer-section"
          id="slider-left-skip-link"
          onClick={handleSliderSkip}
        >
          Skip to Footer
        </SkipButton>
      )}

      <div className={styles.sliderSection}>
        <div className={styles.sliderContainer}>
          {/* WCAG FIXES: Added proper ARIA labels and live region for screen reader announcements */}
          <div
            className={styles.slideWrapper}
            role="region"
            aria-label="Image carousel"
            aria-live="polite"
            aria-atomic="true"
          >
            <button
              onClick={() => changeSlide(-1)}
              disabled={currentIndex === 0}
              className={`${styles.navButton} ${styles.navButtonLeft}`}
              aria-label={`Previous slide. Currently showing slide ${
                currentIndex + 1
              } of ${images.length}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <title>Previous slide arrow</title>
                <desc>Left-pointing arrow icon for navigating to the previous slide</desc>
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div className={styles.slide}>
              {!imageError ? (
                <div className={styles.imageWrapper}>
                  <Image
                    src={currentImage.src}
                    alt={`${currentImage.title} - ${
                      currentImage.description || "Whale tracking app interface"
                    }`}
                    className={styles.slideImage}
                    width={400}
                    height={800}
                    onError={handleImageError}
                    priority={currentIndex === 0}
                  />
                </div>
              ) : (
                <div className={styles.fallbackContent}>
                  <div className={styles.fallbackTitle}>
                    {currentImage.title}
                  </div>
                  <small className={styles.fallbackSubtitle}>
                    Image not found: {currentImage.src}
                  </small>
                </div>
              )}
              <div className={styles.imageOverlay}></div>
            </div>

            <button
              onClick={() => changeSlide(1)}
              disabled={currentIndex === images.length - 1}
              className={`${styles.navButton} ${styles.navButtonRight}`}
              aria-label={`Next slide. Currently showing slide ${
                currentIndex + 1
              } of ${images.length}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <title>Next slide arrow</title>
                <desc>Right-pointing arrow icon for navigating to the next slide</desc>
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>

          <div
            className={styles.dotsNavigation}
            role="tablist"
            aria-label="Slide navigation"
          >
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`${styles.dot} ${
                  index === currentIndex ? styles.dotActive : ""
                }`}
                role="tab"
                aria-selected={index === currentIndex}
                aria-label={`Go to slide ${index + 1} of ${images.length}`}
                tabIndex={-1}
              />
            ))}
          </div>

          {/* Arrow buttons container for mobile */}
          <div className={styles.arrowContainer}>
            <button
              onClick={() => changeSlide(-1)}
              disabled={currentIndex === 0}
              className={`${styles.navButton} ${styles.navButtonLeft}`}
              aria-label={`Previous slide. Currently showing slide ${
                currentIndex + 1
              } of ${images.length}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <title>Previous slide arrow</title>
                <desc>Left-pointing arrow icon for navigating to the previous slide</desc>
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <button
              onClick={() => changeSlide(1)}
              disabled={currentIndex === images.length - 1}
              className={`${styles.navButton} ${styles.navButtonRight}`}
              aria-label={`Next slide. Currently showing slide ${
                currentIndex + 1
              } of ${images.length}`}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <title>Next slide arrow</title>
                <desc>Right-pointing arrow icon for navigating to the next slide</desc>
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className={styles.contentSection}>
        <h1>Tracking A Whale</h1>
        <p className={styles.paragraph}>
          In this example, the app guides the user to one of its four main
          features: &ldquo;Scan a Whale.&rdquo; By taking a photo of the
          whale&apos;s tail—used as a unique identifier—the user can later track
          the whale with minimal effort. The experience is designed to be fast,
          engaging, and fun, mirroring the excitement of the boat trip without
          distracting from it. The app defaults to dark mode, as scanning with
          the camera in bright sunlight requires high contrast, making dark mode
          the optimal choice for a user-friendly experience
        </p>
      </div>
    </div>
  );
};

export default SliderPhoneLeft;
