import TypewriterText from "./TypewriterText";
import styles from "./DynamicBoxHome.module.css";
import { useDarkMode } from "../../Hooks/useDarkMode";

export default function DynamicBox() {
  const isDarkMode = useDarkMode();

  return (
    // CRITICAL WCAG FIX: ADDED MAIN LANDMARK FOR SEMANTIC STRUCTURE
    <main
      className={`${styles.container} ${
        isDarkMode ? styles.containerDark : ""
      }`}
      role="main"
    >
      {/* CRITICAL WCAG FIX: CHANGED TO H1 FOR PROPER HEADING HIERARCHY */}
      <h1
        className={`${styles.heading} ${isDarkMode ? styles.headingDark : ""}`}
      >
        <TypewriterText 
          text="DANCING TO COLORS AND SHAPES!" 
          typewriterClass={styles.typewriter}
          cursorClass={styles.cursor}
        />
      </h1>
      <p className={styles.paragraph}>
     I create my own design opera—a symphony where colors and shapes plays  together on a stage to create a beautiful sonata, while the elegant typefaces and fonts are making the show more interesting. Storytelling is the thread that weaves all these elements together, inviting users to journey gracefully through my harmonious world of design.
      </p>
    </main>
  );
}
