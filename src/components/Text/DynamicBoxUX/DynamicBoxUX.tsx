import TypewriterText from "./TypewriterText";
import styles from "./DynamicBoxUX.module.css";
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
          text="Human-centered. Always!"
          typewriterClass={styles.typewriterText}
          cursorClass={styles.cursor}
        />
      </h1>
      <p className={styles.paragraph}>
I’m drawn to the Bauhaus philosophy that form follows function (FFF), where purpose shapes design. When elements are harmonized, synchronized, and working together, the result is a design that feels truly complete.
By starting with functionality and clarity, beauty becomes a natural outcom

      </p>
    </main>
  );
}
