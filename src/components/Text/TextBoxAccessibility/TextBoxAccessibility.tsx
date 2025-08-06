import React from "react";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./TextBoxAccessibility.module.css";

const TextBox = () => {
  const isDarkMode = useDarkMode();

  return (
    // WCAG FIXES: Added main landmark role for proper page structure navigation
    // CRITICAL WCAG FIX: Main landmark provides essential page structure for screen readers
    <main role="main" className={styles.boxAnimated}>
      {/* WCAG FIXES: Changed from h2 to h1 for proper heading hierarchy */}
      {/* CRITICAL WCAG FIX: H1 establishes correct heading structure starting from level 1 */}
      <h1 >
        it starts before design starts
      </h1>
      <p className={`${styles.paragraph} ${isDarkMode ? styles.paragraphDark : styles.paragraphLight}`}>
        I like to call it Act with Sensitivity.<br/>
     Accessibility begins even before the first sketches or design wireframes are created. It’s not just about including—it’s about not excluding a large portion of the population.<br/><br/>
By designing with accessibility in mind from the start, we are not only meeting ethical and legal standards but also ensuring that a large and valuable audience is not left out of your product or service.

      </p>
    </main>
  );
};

export default TextBox;