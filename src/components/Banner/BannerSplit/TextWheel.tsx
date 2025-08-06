import React, { useState, useEffect } from "react";
import { useDarkMode } from "../../Hooks/useDarkMode"; // Import the custom hook
import styles from "./TextWheel.module.css";

const TextWheel = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const isDarkMode = useDarkMode(); // Use the custom hook

  const words = [
    "Web Design!",
    "Print Design!",
    "Branding",
    "Accessibility",
    "UX/UI",
    "Prototyping",
    "Photography",
    "Video Editing",
    "Animation",
    "Painting",
    "Data Visualization",
  ];

  useEffect(() => {
    // Start animation immediately when component mounts
    const timer = setTimeout(() => {
      setIsAnimating(true);
    }, 500); // Small delay to ensure smooth start

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={styles.container}
      aria-hidden="true"
      role="presentation"
      data-theme={isDarkMode ? "dark" : "light"}
      tabIndex={-1}
    >
      <div className={styles.title} tabIndex={-1}>
        <div className={styles.carousel} tabIndex={-1}>
          <ul
            className={`${styles.wordList} ${
              isAnimating ? styles.animate : ""
            }`}
            tabIndex={-1}
          >
            {words.map((word, index) => (
              <li key={index} className={styles.wordItem} tabIndex={-1}>
                <span className={styles.wordText} tabIndex={-1}>
                  {word}
                </span>
              </li>
            ))}
            <li className={styles.wordItem} tabIndex={-1}>
              <span className={styles.wordText} tabIndex={-1}>
                {words[0]}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className={styles.progressContainer} tabIndex={-1}>
        <div className={styles.progressBar} tabIndex={-1}>
          <div
            className={`${styles.progressFill} ${
              isAnimating ? styles.animateProgress : ""
            }`}
            tabIndex={-1}
          />
        </div>
      </div>
    </div>
  );
};

export default TextWheel;
