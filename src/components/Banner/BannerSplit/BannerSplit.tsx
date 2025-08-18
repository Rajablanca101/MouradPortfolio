import React, { useState, useEffect } from "react";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./BannerSplit.module.css";

declare const window: any;

const BannerSplit = () => {
  const [scrollY, setScrollY] = useState(0);
  const isDarkMode = useDarkMode();
  const [windowWidth, setWindowWidth] = useState(1200); // Default value
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    // Set client-side flag and initial window width
    setIsClient(true);
    setWindowWidth(window.innerWidth);

    const handleScroll = () => setScrollY(window.scrollY);
    const handleResize = () => setWindowWidth(window.innerWidth);

    (window as any).addEventListener("scroll", handleScroll);
    (window as any).addEventListener("resize", handleResize);

    return () => {
      (window as any).removeEventListener("scroll", handleScroll);
      (window as any).removeEventListener("resize", handleResize);
    };
  }, []);

  // Use consistent width during SSR and initial client render
  const effectiveWidth = isClient ? windowWidth : 1200;
  // Calculate scroll-based values
  const scrollProgress = Math.min(scrollY / 600, 1);
  const aspectRatio = 350 / 866;
  let containerHeight = effectiveWidth * aspectRatio;

  if (effectiveWidth < 768) {
    containerHeight *= 1.5;
  }

  // Transform calculations
  const getTransformValue = () => {
    if (effectiveWidth < 768) {
      return scrollProgress * (effectiveWidth / 2 + 50);
    }
    const baseTransform = effectiveWidth / 2;
    const buffer = effectiveWidth < 1024 ? 150 : 200;
    return scrollProgress * (baseTransform + buffer);
  };

  const transformValue = getTransformValue();


  // Image selection based on dark mode and screen size
  const getImage = (name: string) => {
    // On phone sizes, use the appropriate phone image based on theme
    if (effectiveWidth < 768) {
      return isDarkMode ? "/images/BannerSplit/BanneSplitPhoneDark.svg" : "/images/BannerSplit/BanneSplitPhoneLight.svg";
    }
    
    if (name === "Left") {
      return isDarkMode ? "/images/BannerSplit/LeftDark.svg" : "/images/BannerSplit/Left.svg";
    } else if (name === "Right") {
      return isDarkMode ? "/images/BannerSplit/RightDark.svg" : "/images/BannerSplit/Right.svg";
    }
    return "";
  };

  return (
    <div
      className={styles.container}
      aria-hidden="true"
      role="presentation"
      data-theme={isDarkMode ? "dark" : "light"}
      tabIndex={-1}
    >

      {/* Split hero section */}
      <div
        className={styles.heroSection}
        style={{ height: `${containerHeight}px` }}
        tabIndex={-1}
      >
        <div className={styles.imageContainer} tabIndex={-1}>
          {effectiveWidth < 768 ? (
            // Single image for phone sizes
            <div className={styles.singleImageContainer} tabIndex={-1}>
              <img
                src={getImage("Phone")}
                alt=""
                role="presentation"
                aria-hidden="true"
                tabIndex={-1}
                className={styles.singleImage}
              />
            </div>
          ) : (
            // Split images for larger screens
            <>
              {/* Left half */}
              <div
                className={`${styles.imageHalf} ${styles.left}`}
                style={{ transform: `translateX(${-transformValue}px)` }}
                tabIndex={-1}
              >
                <img
                  src={getImage("Left")}
                  alt=""
                  role="presentation"
                  aria-hidden="true"
                  tabIndex={-1}
                  className={styles.image}
                  style={{
                    width: "100%",
                    objectFit: "contain",
                    objectPosition: "right center",
                  }}
                />
              </div>

              {/* Right half */}
              <div
                className={`${styles.imageHalf} ${styles.right}`}
                style={{ transform: `translateX(${transformValue}px)` }}
                tabIndex={-1}
              >
                <img
                  src={getImage("Right")}
                  alt=""
                  role="presentation"
                  aria-hidden="true"
                  tabIndex={-1}
                  className={styles.image}
                  style={{
                    width: "100%",
                    objectFit: "contain",
                    objectPosition: "left center",
                  }}
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default BannerSplit;