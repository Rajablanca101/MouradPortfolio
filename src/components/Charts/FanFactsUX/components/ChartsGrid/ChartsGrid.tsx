import React from "react";
import { useDarkMode } from "../../../../Hooks/useDarkMode";
import AttentionSpanChart from "../charts/AttentionSpanChart/AttentionSpanChart";
import DeviceUsageChart from "../charts/DeviceUsageChart/DeviceUsageChart";
import AccessibilityChart from "../charts/AccessibilityChart/AccessibilityChart";
import ConversionChart from "../charts/ConversionChart/ConversionChart";
import TaskCompletionChart from "../charts/TaskCompletionChart/TaskCompletionChart";
import EngagementChart from "../charts/EngagementChart/EngagementChart";
import styles from "./ChartsGrid.module.css";

const ChartsGrid = () => {
  const isDarkMode = useDarkMode();

  return (
    // Added semantic section with proper ARIA landmarks
    <section 
      className={`${styles.chartsSection} ${isDarkMode ? styles.chartsSectionDark : styles.chartsSectionLight}`}
      aria-labelledby="charts-heading"
      role="region"
    >
      {/* Added heading for screen reader navigation */}
      <h2 id="charts-heading" className={styles.srOnly}>
        Analytics Charts
      </h2>
      
      {/* Added proper ARIA label for the grid */}
      <div 
        className={styles.grid}
        role="group"
        aria-label="Collection of analytics charts"
        aria-describedby="charts-description"
      >
        {/* Added description for screen readers */}
        <div id="charts-description" className={styles.srOnly}>
          Six analytics charts showing user attention span, device usage, accessibility metrics, conversion rates, task completion, and engagement patterns.
        </div>
        
        <AttentionSpanChart />
        <DeviceUsageChart />
        <AccessibilityChart />
        <ConversionChart />
        <TaskCompletionChart />
        <EngagementChart />
      </div>
    </section>
  );
};

export default ChartsGrid;