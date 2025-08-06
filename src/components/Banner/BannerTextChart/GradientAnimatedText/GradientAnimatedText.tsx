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
       It’s reflected in the many hats I wear—wherever I go, stakeholders can rely on me to bridge their vision to reality with ease. My goal is to keep everything organized and connected, so whatever you need, I can deliver it effectively.<br/><br/>
       Whether it’s front-end web design using tools like React, WordPress, HTML, and CSS; UX design with Figma and Framer; or print design with Illustrator, Photoshop, and InDesign, I bring ideas to life across mediums. I also work in video and post-production, using Premiere Pro, After Effects, and Audition to enhance visual storytelling.
        </p>
      </section>
    </main>
  );
}
