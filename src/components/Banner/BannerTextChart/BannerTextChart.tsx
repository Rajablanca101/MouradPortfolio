import React from "react";
import GradientAnimatedText from "./GradientAnimatedText/GradientAnimatedText";
import AnimatedRings from "./AnimatedRings/AnimatedRings";
import styles from "./BannerTextChart.module.css";
import { useDarkMode } from "../../Hooks/useDarkMode";
import SkipButton from "../../UI/SkipButton/SkipButton";

const BannerTextChart = () => {
  const isDarkMode = useDarkMode();

  const handleSkipToTestimonials = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    if (e.target instanceof HTMLElement) {
      e.target.blur();
    }

    const testimonialsSection = document.getElementById("testimonials-heading");
    if (testimonialsSection) {
      testimonialsSection.scrollIntoView({ behavior: "smooth", block: "start" });
      
      setTimeout(() => {
        testimonialsSection.focus();
      }, 500);
    }
  };

  return (
    <div
      id="banner-text-chart"
      tabIndex={-1}
      className={`${styles.container} ${
        isDarkMode ? styles.containerDark : ""
      }`}
    >
      <SkipButton
        href="#testimonials-heading"
        onClick={handleSkipToTestimonials}
        id="banner-text-chart-skip-link"
      >
        Skip to Testimonials
      </SkipButton>
      
      <div className={styles.leftSection}>
        <GradientAnimatedText />
      </div>
      <div className={styles.rightSection}>
        <AnimatedRings />
      </div>
    </div>
  );
};

export default BannerTextChart;
