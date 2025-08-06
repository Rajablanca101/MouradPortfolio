import React from "react";
import GradientAnimatedText from "./GradientAnimatedText/GradientAnimatedText";
import AnimatedRings from "./AnimatedRings/AnimatedRings";
import styles from "./BannerTextChart.module.css";
import { useDarkMode } from "../../Hooks/useDarkMode";

const BannerTextChart = () => {
  const isDarkMode = useDarkMode();

  return (
    <div
      className={`${styles.container} ${
        isDarkMode ? styles.containerDark : ""
      }`}
    >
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
