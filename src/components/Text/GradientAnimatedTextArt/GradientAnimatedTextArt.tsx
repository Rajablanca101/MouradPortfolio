import React from "react";
import styles from "./GradientAnimatedTextBranding.module.css";
import { useDarkMode } from "../../Hooks/useDarkMode";

export default function GradientAnimatedTextBranding() {
  const isDarkMode = useDarkMode();

  return (
    // WCAG FIXES: Added main landmark for screen reader navigation - CRITICAL WCAG FIX
    <main className={styles.wrapper}>
      <section className={styles.container}>
        {/* WCAG FIXES: Changed to h1 for proper heading hierarchy - CRITICAL WCAG FIX */}
        <h1
          className={`${styles.heading} ${
            isDarkMode ? styles.gradientTextDark : styles.gradientText
          }`}
        >
          All in One Place
        </h1>
        <p className={styles.paragraph}>
          Design is where function meets emotion, and my portfolio is a
          reflection of that balance—where colors evoke mood, shapes guide the
          eye, and typefaces give voice to ideas. I explore the language of
          visual design through thoughtful composition and purposeful
          aesthetics, crafting experiences that are not only beautiful but also
          clear, intuitive, and impactful.
        </p>
      </section>
    </main>
  );
}
