import React from "react";
import { useDarkMode } from "../../Hooks/useDarkMode";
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
        {/* <h1 id="about-heading" className="heading"> */}
        <h1 id="about-heading">talking about hats</h1>
        <p className="paragraph">
          Wearing many hats as a designer, I work across a wide range of
          disciplines—whether it&apos;s front-end web design using tools like
          React, WordPress, HTML, and CSS; UX design with Figma and Framer; or
          print design through Illustrator, Photoshop, and InDesign. I also
          bring ideas to life through video and post-production using Premiere
          Pro, After Effects, and Audition. No matter the medium, my process is
          grounded in one clear purpose: making things better—more intuitive,
          more inclusive, and more enjoyable for the user.
        </p>
      </section>
    </main>
  );
}
