import React from "react";
import Image from "next/image";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import slides3 from "./OceaniaProcess.json";
import styles from "./SliderOceaniaProcess.module.css";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import { LazyLoadTypes } from "react-slick";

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
    (item) => item.category === "Oceania-Process-Data"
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
    lazyLoad: "ondemand" as LazyLoadTypes,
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
                  {/* WCAG FIXES: CRITICAL WCAG FIX - Using Next.js Image component */}
                  <div className={styles.imageWrapper}>
                    <Image
                      src={slide.image}
                      alt={
                        slide.description
                          ? `${slide.title}: ${slide.description}`
                          : slide.title || `Design process slide ${index + 1}`
                      }
                      width={1200}
                      height={800}
                      quality={90}
                      loading="lazy"
                      placeholder="blur"
                      blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAACAAMDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                      className={isDarkMode ? styles.imageDark : ""}
                      style={{
                        width: '100%',
                        height: 'auto',
                        objectFit: 'contain'
                      }}
                      onError={(e: any) => {
                        const target = e.target as HTMLImageElement;
                        target.src = "/images/placeholder.png";
                      }}
                    />
                  </div>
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