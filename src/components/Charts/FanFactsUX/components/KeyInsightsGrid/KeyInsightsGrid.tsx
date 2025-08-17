import React from "react";
import { Clock, Smartphone, Eye } from "lucide-react";
import { useDarkMode } from "..//../../../Hooks/useDarkMode"; // Import the custom hook
import styles from "./KeyInsightsGrid.module.css";

const insights = [
  {
    value: "8s",
    label: "Average time to decide to stay",
    icon: Clock,
  },
  {
    value: "60%",
    label: "Mobile traffic in 2024",
    icon: Smartphone,
  },
  {
    value: "41%",
    label: "Users with accessibility needs",
    icon: Eye,
  },
];

const KeyInsightsGrid = () => {
  const isDarkMode = useDarkMode(); // Use the custom hook

  return (
    <section
      aria-labelledby="insights-heading"
      className={styles.insightsSection}
      data-theme={isDarkMode ? "dark" : "light"}
    >
      <h2 id="insights-heading" className={styles.visuallyHidden}>
        Key Website Insights
      </h2>
      <div className={styles.grid}>
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div
              key={index}
              className={styles.card}
              role="article"
              aria-labelledby={`insight-${index}`}
            >
              <div className={styles.content}>
                <div className={styles.value} id={`insight-${index}`}>
                  {insight.value}
                </div>
                <p className={styles.label}>{insight.label}</p>
                <div className={styles.reference}>*{index + 1}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default KeyInsightsGrid;
