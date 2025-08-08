import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useDarkMode } from "../../Hooks/useDarkMode";
import slides2 from "./Framework.json";
import styles from "./SliderUXFrameworkNew.module.css";
import MagnifierIcon from "./Magnifier.svg";

interface CustomArrowProps {
  onClick?: () => void;
  direction: "prev" | "next";
}

const CustomArrow: React.FC<CustomArrowProps> = ({ onClick, direction }) => (
  <button
    className={`${styles.customArrow} ${
      direction === "prev" ? styles.prevArrow : styles.nextArrow
    }`}
    onClick={onClick}
    aria-label={direction === "prev" ? "Previous slide" : "Next slide"}
  >
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d={direction === "prev" ? "M15 18L9 12L15 6" : "M9 18L15 12L9 6"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
);

const SliderUXFrameworkNew = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [magnifierEnabled, setMagnifierEnabled] = useState(false);
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 });
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [imgDimensions, setImgDimensions] = useState({ width: 0, height: 0 });
  const [imageLoaded, setImageLoaded] = useState<{ [key: string]: boolean }>({});
  const [showSkipLink, setShowSkipLink] = useState(false);
  const isDarkMode = useDarkMode();

  const totalSlides = slides2.length;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        setShowSkipLink(true);
      } else if (e.key === "ArrowLeft") {
        goToPreviousSlide();
      } else if (e.key === "ArrowRight") {
        goToNextSlide();
      }
    };

    const handleClick = () => {
      setShowSkipLink(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClick);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClick);
    };
  }, [currentSlide]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const goToPreviousSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const goToNextSlide = () => {
    setCurrentSlide((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const handleSkipToGallery = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    (e.target as HTMLElement).blur();
    const gallerySection = document.getElementById("gallery-section");
    if (gallerySection) {
      gallerySection.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(() => {
        gallerySection.setAttribute("tabindex", "-1");
        gallerySection.focus();
      }, 500);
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

  const currentSlideData = slides2[currentSlide];
  const imageUrl = isDarkMode ? currentSlideData.imageDark : currentSlideData.imageLight;

  return (
    <div
      id="slider-ux-framework"
      tabIndex={-1}
      className={styles.componentWrapper}
      data-theme={isDarkMode ? "dark" : "light"}
    >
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
                onChange={(e) => setMagnifierEnabled(e.target.checked)}
                className={styles.toggleInput}
                aria-describedby="magnifier-description"
              />
              <span className={styles.toggleSlider}></span>
              <span className={styles.toggleText}>
                Magnifier
                <Image
                  src={MagnifierIcon}
                  alt=""
                  width={40}
                  height={40}
                  className={styles.magnifierIcon}
                  aria-hidden="true"
                />
              </span>
            </label>
            <span id="magnifier-description" className={styles.visuallyHidden}>
              Toggle magnifier tool to zoom in on slide images
            </span>
          </div>
        </div>

        <div
          className={styles.imageSlider}
          role="region"
          aria-labelledby="ux-framework-heading"
          aria-live="polite"
          aria-atomic="false"
        >
          <div
            className={styles.visuallyHidden}
            aria-live="polite"
            aria-atomic="true"
          >
            Slide {currentSlide + 1} of {totalSlides}: {currentSlideData.description}
          </div>

          <div className={styles.slideContainer}>
            <CustomArrow onClick={goToPreviousSlide} direction="prev" />
            
            <div className={styles.imageWrapper}>
              <Image
                src={imageUrl}
                alt={`UX Framework ${currentSlideData.description}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 90vw, 1200px"
                onLoad={() => handleImageLoad(currentSlideData.id)}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                style={{
                  cursor: magnifierEnabled && showMagnifier ? "crosshair" : "default",
                  objectFit: "contain",
                }}
                role="img"
                aria-describedby={`slide-description-${currentSlideData.id}`}
                priority
                unoptimized={true}
              />

              {magnifierEnabled && showMagnifier && imageLoaded[currentSlideData.id] && (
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
                      backgroundPositionX: `-${magnifierPosition.x * 1.5 - 150}px`,
                      backgroundPositionY: `-${magnifierPosition.y * 1.5 - 50}px`,
                    }}
                    role="img"
                    aria-label={`Magnified view of ${currentSlideData.description}`}
                    aria-hidden="true"
                  />
                </>
              )}
            </div>

            <CustomArrow onClick={goToNextSlide} direction="next" />
          </div>

          <div className={styles.dotsContainer}>
            {slides2.map((_, index) => (
              <button
                key={index}
                className={`${styles.dot} ${
                  index === currentSlide ? styles.activeDot : ""
                }`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <div
            id={`slide-description-${currentSlideData.id}`}
            className={styles.visuallyHidden}
          >
            {currentSlideData.description}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SliderUXFrameworkNew;