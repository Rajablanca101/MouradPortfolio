import React from "react";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import styles from "./GradientAnimatedText.module.css";

export default function GradientAnimatedText() {
  const isDarkMode = useDarkMode();

  return (
    // CRITICAL WCAG FIX: Changed from generic section to main landmark
    <main className={styles.wrapper}>
      {/* CRITICAL WCAG FIX: Added proper section with aria-labelledby */}
      <section
        className={`${styles.container} ${isDarkMode ? styles.darkMode : ""}`}
        aria-labelledby="about-heading"
      >
        {/* CRITICAL WCAG FIX: Changed h2 to h1 for proper heading hierarchy */}
        <h1 id="about-heading" className={isDarkMode ? styles.headingDark : ""}>
          talking about hats
        </h1>
        <p className={`paragraph ${isDarkMode ? styles.paragraphDark : ""}`}>
          I wear many hats, all serving one purpose: turning vision into reality
          with clarity and ease. Organized and adaptable, I connect the dots so
          ideas move seamlessly from concept to completion using the diverse
          tools at my disposal.
          <br />
          <br />
          From front-end design in React, WordPress, HTML, and CSS, to UX in
          Figma and Framer, to print with Illustrator, Photoshop, and InDesign—I
          shape experiences across mediums. I also craft stories through video
          and post-production, using Premiere Pro, After Effects, and Audition
          to bring motion and sound to life.
        </p>
      </section>
    </main>
  );
}
