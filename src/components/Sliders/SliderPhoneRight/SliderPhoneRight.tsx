import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useDarkMode } from "../../Hooks/useDarkMode";
import SkipButton from "../../UI/SkipButton/SkipButton";
import oceaniaData from "./OceaniaPrototypeBook.json";
import styles from "./SliderPhoneRight.module.css";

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

const SliderPhoneRight: React.FC = () => {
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
  const [hasGlowed, setHasGlowed] = useState<boolean>(false);
  const [showSkipLink, setShowSkipLink] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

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

  // Function to apply glow effect
  const applyGlowEffect = useCallback(
    (element: HTMLElement, isFromSkipLink: boolean = true): void => {
      if (!element || !isFromSkipLink) return;

      const contentWrapper = element.querySelector(
        `.${styles.contentWrapper}`
      ) as HTMLElement | null;

      if (contentWrapper) {
        (contentWrapper as any).classList.add(styles.focusVisible);
      } else {
        (element as any).classList.add(styles.focusVisible);
      }

      element.setAttribute("tabindex", "-1");

      setTimeout(() => {
        if (contentWrapper) {
          (contentWrapper as any).classList.remove(styles.focusVisible);
        }
        (element as any).classList.remove(styles.focusVisible);

        const skipLink = (document as any).getElementById(
          "slider-right-skip-link"
        );
        if (skipLink && showSkipLink) {
          (skipLink as any).focus();
        }
      }, 1300);
    },
    [showSkipLink]
  );

  // Focus management for skip link chain
  useEffect(() => {
    const handleFocus = (): void => {
      const sliderSection = (document as any).getElementById(
        "slider-phone-right"
      );
      if (!sliderSection) return;

      if ((document as any).activeElement === sliderSection) {
        applyGlowEffect(sliderSection, true);
      }
    };

    const sliderSection = (document as any).getElementById(
      "slider-phone-right"
    );
    if (sliderSection) {
      (sliderSection as any).addEventListener("focus", handleFocus);
    }

    return () => {
      if (sliderSection) {
        (sliderSection as any).removeEventListener("focus", handleFocus);
      }
    };
  }, [showSkipLink, applyGlowEffect]);

  // Auto-glow when scrolling into view (commented out as per original)
  useEffect(() => {
    // Intersection observer code commented out
  }, [hasGlowed]);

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

  // Enhanced skip link handler
  const handleSliderSkip = (e: React.MouseEvent<HTMLAnchorElement>): void => {
    e.preventDefault();

    const target = e.currentTarget as HTMLAnchorElement;
    (target as any).blur();

    const sliderLeft = (document as any).getElementById("slider-phone-left");
    if (sliderLeft) {
      sliderLeft.scrollIntoView({ behavior: "smooth", block: "start" });

      setTimeout(() => {
        sliderLeft.setAttribute("tabindex", "-1");
        (sliderLeft as any).focus();
      }, 500);
    }
  };

  // Focus management for skip link
  useEffect(() => {
    const focusSkipLink = (): void => {
      const skipLink = (document as any).getElementById(
        "slider-right-skip-link"
      );
      if (skipLink && showSkipLink) {
        (skipLink as any).focus();
      }
    };

    const checkNavigation = (): void => {
      const hash = (window as any).location.hash;
      if (hash === "#slider-phone-right" && showSkipLink) {
        setTimeout(focusSkipLink, 100);
      }
    };

    (window as any).addEventListener("hashchange", checkNavigation);
    checkNavigation();

    return () => {
      (window as any).removeEventListener("hashchange", checkNavigation);
    };
  }, [showSkipLink]);

  // Image error handler
  const handleImageError = (): void => {
    setImageError(true);
  };

  return (
    <div
      id="slider-phone-right"
      tabIndex={-1}
      className={`${styles.layout} ${styles.sliderFocusable}`}
      data-theme={isDarkMode ? "dark" : "light"}
    >
      {/* Skip link - hidden until Tab is pressed */}
      {showSkipLink && (
        <SkipButton
          href="#slider-phone-left"
          id="slider-right-skip-link"
          onClick={handleSliderSkip}
        >
          Skip to prototype two
        </SkipButton>
      )}

      {/* Main content wrapper */}
      <div className={styles.contentWrapper}>
        {/* WCAG FIXES: Added semantic main element for proper landmark structure */}
        <main className={styles.contentSection}>
          <h1>Booking A Trip</h1>
          <p className={styles.paragraph}>
            In this case study, the prototype demonstrates an example of a user
            journey: booking a trip in the app using light mode. The journey
            simulates a real-world scenario where the user—or member—interacts
            with various features to explore booking options. The goal is to
            make the experience intuitive and effortless, while always giving
            the user the option to switch to dark mode.
          </p>
        </main>

        {/* WCAG FIXES: Added semantic section element and proper ARIA slider structure */}
        <section
          className={styles.sliderSection}
          aria-label="Trip booking prototype screenshots"
        >
          <div className={styles.sliderContainer}>
            {/* WCAG FIXES: Added proper ARIA slider role and properties */}
            <div
              className={styles.slideWrapper}
              role="region"
              aria-label={`Image slider showing ${images.length} screenshots`}
              aria-live="polite"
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

              <div className={styles.slide} id={`slide-${currentIndex}`}>
                {!imageError ? (
                  <div className={styles.imageWrapper}>
                    <Image
                      src={currentImage.src}
                      alt={`Screenshot ${currentIndex + 1} of ${
                        images.length
                      }: ${currentImage.title} - ${
                        currentImage.category
                      } interface showing ${currentImage.description}`}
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

            {/* WCAG FIXES: Enhanced dot navigation with proper ARIA structure */}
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
                  aria-controls={`slide-${index}`}
                  aria-label={`Go to slide ${index + 1}: ${
                    images[index].title
                  }`}
                  tabIndex={index === currentIndex ? 0 : -1}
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
        </section>
      </div>
    </div>
  );
};

export default SliderPhoneRight;
