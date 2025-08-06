import React, { useState, useEffect, useCallback } from "react";
import oceaniaData1 from "../../../../data/OceaniaPrototypeBook.json";
import oceaniaData2 from "../../../../data/OceaniaPrototypeScan.json";
import styles from "./SliderPhoneDryvPrototype.module.css";

const SingleSlider = ({ data, sliderName }) => {
  // Transform JSON data to match expected image structure
  const images = data.map((item) => ({
    id: item.id,
    title: item.title,
    category: item.category,
    src: item.image,
    alt: item.title,
    description: item.description,
  }));

  const [currentIndex, setCurrentIndex] = useState(0);

  const changeSlide = useCallback((direction) => {
    const newIndex = currentIndex + direction;
    if (newIndex >= 0 && newIndex < images.length) {
      setCurrentIndex(newIndex);
    }
  }, [currentIndex, images.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") changeSlide(-1);
      if (e.key === "ArrowRight") changeSlide(1);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [changeSlide]);

  const currentImage = images[currentIndex];

  return (
    <div className={styles.sliderContainer} style={{ minHeight: "auto" }}>
      {/* Optional: Display slider name */}
      {sliderName && (
        <h3 className={styles.sliderTitle}>{sliderName}</h3>
      )}
      
      {/* Navigation */}
      <div className={styles.navigation}>
        <button
          onClick={() => changeSlide(-1)}
          disabled={currentIndex === 0}
          className={styles.navButton}
        >
          Previous
        </button>

        <span className={styles.slideCount}>
          {currentIndex + 1} of {images.length}
        </span>

        <button
          onClick={() => changeSlide(1)}
          disabled={currentIndex === images.length - 1}
          className={styles.navButton}
        >
          Next
        </button>
      </div>

      {/* Main Slide */}
      <div className={styles.slide}>
        {/* Actual Image from JSON */}
        <img
          src={currentImage.src}
          alt={currentImage.alt}
          className={styles.slideImage}
          onError={(e) => {
            // Fallback if image fails to load
            e.target.style.display = "none";
            e.target.nextSibling.style.display = "flex";
          }}
        />

        {/* Fallback content (hidden by default) */}
        <div className={styles.fallbackContent} style={{ display: "none" }}>
          <div className={styles.fallbackTitle}>{currentImage.title}</div>
          <small className={styles.fallbackSubtitle}>
            Image not found: {currentImage.src}
          </small>
        </div>

        {/* Image overlay for better visibility */}
        <div className={styles.imageOverlay}></div>
      </div>

      {/* Dots Navigation */}
      <div className={styles.dotsNavigation}>
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`${styles.dot} ${
              index === currentIndex ? styles.dotActive : ""
            }`}
          />
        ))}
      </div>
    </div>
  );
};

const SliderPhoneDryvPrototype = () => {
  return (
    <div className={styles.contentSliderLayout}>
      {/* Left Content Section */}
      <div className={styles.contentSection}>
        <h1 className={styles.mainTitle}>Oceania Prototype</h1>
        <p className={styles.mainParagraph}>
          Explore our innovative Oceania prototype collection featuring cutting-edge designs 
          and revolutionary concepts. This showcase represents months of dedicated research 
          and development, bringing together the best of modern design principles with 
          sustainable practices. Navigate through our carefully curated selection to discover 
          the future of design excellence.
        </p>
      </div>

      {/* Right Slider Section */}
      <div className={styles.sliderSection}>
        <SingleSlider data={oceaniaData1} sliderName="Oceania Prototype Book" />
      </div>
    </div>
  );
};

export default SliderPhoneDryvPrototype;