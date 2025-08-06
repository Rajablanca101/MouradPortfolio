import React from "react";
import { useDarkMode } from "../../../../Hooks/useDarkMode";
import styles from "./DashboardHeader.module.css";

const DashboardHeader = () => {
  const isDarkMode = useDarkMode();

  return (
    // Added semantic header landmark for screen reader navigation
    <header className={styles.header} role="banner">
      <div className={styles.content}>
        {/* Added aria-label for better screen reader context */}
        <h1 
          className={`${styles.title} ${isDarkMode ? styles.titleDark : styles.titleLight}`} 
          aria-label="UX Fun Fact Dashboard"
        >
          UX Fun Fact
        </h1>
      </div>
    </header>
  );
};

export default DashboardHeader;