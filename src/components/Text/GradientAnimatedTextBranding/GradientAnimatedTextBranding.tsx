import React from "react";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./GradientAnimatedTextBranding.module.css";

export default function GradientAnimatedTextBranding() {
  const isDarkMode = useDarkMode();

  return (
    // WCAG FIXES: Added main landmark for screen reader navigation - CRITICAL WCAG FIX
    <main className={styles.wrapper}>
      <section
        className={`${styles.container} ${isDarkMode ? styles.darkMode : ""}`}
      >
        {/* WCAG FIXES: Changed to h1 for proper heading hierarchy - CRITICAL WCAG FIX */}
        {/* <h1 className="heading">All in One Place</h1> */}
         <h1 >All in One Place</h1>
        <p className="paragraph">
 Colors are more than just visual appeal—they carry meaning and communicate without words.
Certain color tones have become symbols of specific industries, often adopted by leading brands. As a result, newer businesses tend to follow suit, using these colors to signal familiarity and trust.<br/><br/> The same applies to typefaces—some are deeply tied to an industry’s identity, while others simply can’t replace them.
My role is to guide these choices, ensuring your brand sends the right signals, so your audience immediately understands and connects.
Colors, typefaces, and shapes are not just design elements—they’re the vision, the flavor, and the emotional tone your brand shares with the world.

        </p>
      </section>
    </main>
  );
}