import React from "react";
import { useDarkMode } from "../../../../Hooks/useDarkMode"; // Import the custom hook
import SimpleSpeedometer from "../SimpleSpeedometer/SimpleSpeedometer";
import styles from "./KeyStatistics.module.css";

const KeyStatistics = () => {
  const isDarkMode = useDarkMode(); // Use the custom hook

  return (
    <div
      className={styles.container}
      data-theme={isDarkMode ? "dark" : "light"}
    >
      <div className={styles.header}>
        <h2 
          id="statistics-heading" 
          className={styles.title}
          data-component="key-statistics"
        >
          Key Statistics
        </h2>
      </div>

      <div className={styles.firstRow}>
        <div className={styles.card} tabIndex={0} role="article">
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle} data-component="key-statistics">
              F-Pattern
            </h3>
            <p className={styles.cardFact} data-component="key-statistics">
              Eyetracking visualizations show that users often read Web pages in
              an F-shaped pattern.
            </p>
          </div>
          <div className={styles.starNumber}>*4</div>
        </div>

        <div className={`${styles.card} ${styles.speedometerCard}`} tabIndex={0} role="article">
          <div className={styles.speedometerContainer}>
            <SimpleSpeedometer />
          </div>
          <div className={styles.starNumber}>*5</div>
        </div>

        <div className={styles.card} tabIndex={0} role="article">
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle} data-component="key-statistics">
              First Click
            </h3>
            <p className={styles.cardFact} data-component="key-statistics">
              Users decide website quality in{" "}
              <span className={styles.highlighted}>0.05</span> seconds.{" "}
              <span className={styles.highlighted}>50ms</span> is all it takes
              for first impressions
            </p>
          </div>
          <div className={styles.starNumber}>*6</div>
        </div>
      </div>

      <div className={styles.secondRow}>
        <div className={styles.card} tabIndex={0} role="article">
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle} data-component="key-statistics">
              Click Rule
            </h3>
            <p className={styles.cardFact} data-component="key-statistics">
              Users expect to find info within{" "}
              <span className={styles.highlighted}>3</span> clicks. Beyond{" "}
              <span className={styles.highlighted}>3</span> clicks, abandonment
              rate jumps <span className={styles.highlighted}>40%</span>
            </p>
          </div>
          <div className={styles.starNumber}>*7</div>
        </div>

        <div className={styles.card} tabIndex={0} role="article">
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle} data-component="key-statistics">
              Loading Speed
            </h3>
            <p className={styles.cardFact} data-component="key-statistics">
              <span className={styles.highlighted}>1</span> second delay ={" "}
              <span className={styles.highlighted}>7%</span> conversion loss.
              Page speed directly impacts user behavior
            </p>
          </div>
          <div className={styles.starNumber}>*8</div>
        </div>

        <div className={styles.card} tabIndex={0} role="article">
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle} data-component="key-statistics">
              Click Accuracy
            </h3>
            <p className={styles.cardFact} data-component="key-statistics">
              <span className={styles.highlighted}>44px</span> is the optimal
              touch target size. Smaller targets increase error rate by{" "}
              <span className={styles.highlighted}>60%</span>
            </p>
          </div>
          <div className={styles.starNumber}>*9</div>
        </div>

        <div className={styles.card} tabIndex={0} role="article">
          <div className={styles.cardContent}>
            <h3 className={styles.cardTitle} data-component="key-statistics">
              Cognitive Load
            </h3>
            <p className={styles.cardFact} data-component="key-statistics">
              Users can only process{" "}
              <span className={styles.highlighted}>7±2</span> items at once.
              Miller&apos;s Law affects menu and list design
            </p>
          </div>
          <div className={styles.starNumber}>*10</div>
        </div>
      </div>
    </div>
  );
};

export default KeyStatistics;