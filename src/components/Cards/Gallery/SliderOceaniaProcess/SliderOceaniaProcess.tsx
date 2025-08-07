import React from "react";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider = dynamic(() => import("react-slick"), {
  ssr: false,
});
import slides3 from "./OceaniaProcess.json";
import styles from "./SliderOceaniaProcess.module.css";
import { useDarkMode } from "../../../Hooks/useDarkMode";

const SliderOceaniaProcess = () => {
  const isDarkMode = useDarkMode();

  if (!slides3 || slides3.length === 0) {
    return (
      <div
        className={`${styles.errorMessage} ${
          isDarkMode ? styles.errorMessageDark : ""
        }`}
      >
        No slides available
      </div>
    );
  }

  // WCAG FIXES: Filter slides to get actual slide count for accessibility
  const filteredSlides = slides3.filter(
    (item) => ["user", "wireframe", "mockup"].includes(item.category)
  );
  const slideCount = filteredSlides.length;

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    swipeToSlide: true,
    accessibility: true,
    lazyLoad: "ondemand" as const,
    // WCAG FIXES: CRITICAL WCAG FIX - Added proper ARIA labels for carousel accessibility
    focusOnSelect: true,
    useCSS: true,
    useTransform: true,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: true,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: true,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          dots: true,
        },
      },
    ],
  };

  return (
    <div
      className={`${styles.mainWrapper} ${
        isDarkMode ? styles.mainWrapperDark : ""
      }`}
    >
      <div
        className={`${styles.imageSlider} ${
          isDarkMode ? styles.imageSliderDark : ""
        }`}
      >
        {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper ARIA labels and role for carousel */}
        <div
          role="region"
          aria-label="Oceania Process Design Gallery"
          aria-live="polite"
        >
          <Slider {...settings}>
            {filteredSlides.map((slide, index) => (
              <div key={slide.id || index} className={styles.slide}>
                <div className={styles.slideContent}>
                  {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper alt text and ARIA labels for images */}
                  <img
                    src={slide.image}
                    alt={
                      slide.description
                        ? `${slide.title}: ${slide.description}`
                        : slide.title || `Design process slide ${index + 1}`
                    }
                    loading="lazy"
                    role="img"
                    aria-describedby={`slide-desc-${slide.id || index}`}
                    className={isDarkMode ? styles.imageDark : ""}
                    onError={(e: React.SyntheticEvent<HTMLImageElement>) => {
                      const target = e.currentTarget;
                      target.setAttribute("src", "/images/placeholder.png");
                    }}
                  />
                  {(slide.description || slide.title) && (
                    <p
                      className={`${styles.slideText} ${
                        isDarkMode ? styles.slideTextDark : ""
                      }`}
                      id={`slide-desc-${slide.id || index}`}
                      aria-label={`Slide ${index + 1} of ${slideCount}: ${
                        slide.description || slide.title
                      }`}
                    >
                      {slide.description || slide.title}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default SliderOceaniaProcess;
