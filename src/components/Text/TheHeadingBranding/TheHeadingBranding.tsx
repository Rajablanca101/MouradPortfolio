import styles from "./TheHeadingBranding.module.css";
import { useDarkMode } from "../../Hooks/useDarkMode";

export default function TheHeading() {
  const isDarkMode = useDarkMode();

  return (
    // WCAG FIXES: CRITICAL WCAG FIX - Changed from section to div for wrapper as it doesn't contain a heading that describes the section
    <div className={styles.wrapper}>
      {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper section with aria-labelledby for semantic structure */}
      <section className={styles.container} aria-labelledby="story-heading">
        {/* WCAG FIXES: CRITICAL WCAG FIX - Changed from h2 to h1 to establish proper heading hierarchy, added id for aria-labelledby reference */}
        <h1
          id="story-heading"
          className={`${styles.heading} ${
            isDarkMode ? styles.headingDark : ""
          }`}
        >
          Another way of telling your story
        </h1>
      </section>
    </div>
  );
}
