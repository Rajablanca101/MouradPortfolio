import React, { useState, useEffect } from "react";
import { Target } from "lucide-react";
import { chartData } from "../../data/chartData";
import MetricCard from "../../MetricCard/MetricCard";
import { useDarkMode } from "../../../../../Hooks/useDarkMode";
import styles from "./ConversionChart.module.css";
import cardStyles from "../../MetricCard/MetricCard.module.css";

declare const requestAnimationFrame: any;

const ConversionChart = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [animationProgress, setAnimationProgress] = useState(0);
  const [isAnimating, setIsAnimating] = useState(true);
  const isDarkMode = useDarkMode();

  // Define inline styles for guaranteed consistency
  const metricValueStyle = {
    fontSize: "2rem",
    fontWeight: isDarkMode ? 700 : 800,
    color: isDarkMode ? "#8eb5e2" : "#4a6090",
    margin: 0,
    animation: "counterPulse 2s ease-out",
  };

  const metricLabelStyle: React.CSSProperties = {
    fontSize: "14px",
    fontWeight: 600,
    color: isDarkMode ? "#d1d5db" : "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginTop: "0.25rem",
  };

  const legendTextStyle = {
    fontSize: "12px",
    fontWeight: 500,
    color: isDarkMode ? "#e2e8f0" : "#475569",
    whiteSpace: "nowrap",
    letterSpacing: "0.025em",
    lineHeight: 1.2,
  };

  useEffect(() => {
    const duration = 2000;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      setAnimationProgress(easeOutCubic);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setIsAnimating(false);
      }
    };

    animate();
  }, []);

  const colors = [
    { default: "#5679b4", hover: "#4a6090" },
    { default: "#7da6dd", hover: "#6890d1" },
    { default: "#8eb5e2", hover: "#7da6dd" },
    { default: "#96bce9", hover: "#8eb5e2" },
    { default: "#6890d1", hover: "#5c7fb0" },
    { default: "#5c7fb0", hover: "#5679b4" },
  ];

  const maxValue = Math.max(...chartData.conversion.map((item) => item.rate));

  const averageRate =
    chartData.conversion.reduce((sum, item) => sum + item.rate, 0) /
    chartData.conversion.length;

  // Generate chart description for screen readers
  const chartDescription = `Bar chart showing conversion rates for ${
    chartData.conversion.length
  } pages. Average conversion rate is ${averageRate.toFixed(
    1
  )}%. Data ranges from ${Math.min(
    ...chartData.conversion.map((item) => item.rate)
  )}% to ${Math.max(...chartData.conversion.map((item) => item.rate))}%.`;

  const renderBars = () => {
    return chartData.conversion.map((item, index) => {
      const targetWidth = (item.rate / maxValue) * 85;
      const animatedWidth = targetWidth * animationProgress;
      const colorPair = colors[index % colors.length];
      const animationDelay = index * 0.1;
      const shouldAnimate = animationProgress > animationDelay;

      return (
        <div
          key={index}
          className={`${styles.barItem} ${
            shouldAnimate ? styles.animating : ""
          }`}
        >
          <div className={styles.barTrack}>
            <div
              className={styles.barFill}
              style={{
                width: `${animatedWidth}%`,
                background: `linear-gradient(135deg, ${colorPair.default} 0%, ${colorPair.hover} 100%)`,
                boxShadow: `0 4px 16px ${colorPair.default}30, 0 2px 8px ${colorPair.default}20`,
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              aria-label={`${item.page} conversion rate: ${item.rate}%`}
            >
              <div className={styles.barValue}>{item.rate}%</div>
            </div>
          </div>
        </div>
      );
    });
  };

  const renderLegend = () => {
    return (
      <div className={styles.legend} role="list" aria-label="Page legend">
        {chartData.conversion.map((item, index) => {
          const colorPair = colors[index % colors.length];
          const shouldShowLegend = animationProgress > 0.5;

          return (
            <div
              key={index}
              className={`${styles.legendItem} ${
                shouldShowLegend ? styles.fadeIn : ""
              }`}
              style={{
                transitionDelay: `${index * 0.05}s`,
              }}
              role="listitem"
            >
              <div
                className={styles.legendColor}
                style={{
                  background: `linear-gradient(135deg, ${colorPair.default} 0%, ${colorPair.hover} 100%)`,
                  boxShadow: `0 2px 8px ${colorPair.default}40`,
                }}
                aria-hidden="true"
              />
              <span style={legendTextStyle}>{item.page}</span>
            </div>
          );
        })}
      </div>
    );
  };

  // Data table for screen readers
  const renderDataTable = () => {
    return (
      <table
        className={styles.dataTable}
        aria-label="Conversion rates data table"
      >
        <thead>
          <tr>
            <th scope="col">Page</th>
            <th scope="col">Conversion Rate</th>
          </tr>
        </thead>
        <tbody>
          {chartData.conversion.map((item, index) => (
            <tr key={index}>
              <td>{item.page}</td>
              <td>{item.rate}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <MetricCard 
      title="Conversion Rates by Page"
      icon={undefined}
      onClick={undefined}
      className={cardStyles.conversionCard}
      aria-label="Conversion Rates metric"
      aria-describedby="conversion-chart-description"
    >
      <div className={styles.container}>
        <div
          className={`${styles.header} ${!isAnimating ? styles.fadeIn : ""}`}
        >
          <div style={metricValueStyle}>
            {(averageRate * animationProgress).toFixed(1)}%
          </div>
          <div style={metricLabelStyle}>Average Rate</div>
        </div>

        {/* Added chart region with proper labeling */}
        <div
          className={styles.chartWrapper}
          role="img"
          aria-label="Conversion rates bar chart"
          aria-describedby="chart-description"
        >
          {/* Hidden description for screen readers */}
          <div id="chart-description" className={styles.srOnly}>
            {chartDescription}
          </div>

          <div
            className={styles.barContainer}
            role="group"
            aria-label="Conversion rate bars"
          >
            {renderBars()}
          </div>

          {hoveredIndex !== null && (
            <div
              className={`${styles.tooltip} ${
                isDarkMode ? styles.tooltipDark : styles.tooltipLight
              }`}
              role="tooltip"
              aria-live="polite"
            >
              <div className={styles.tooltipTitle}>
                {chartData.conversion[hoveredIndex].page}
              </div>
            </div>
          )}
        </div>

        {/* Enhanced legend with proper labeling */}
        {renderLegend()}

        {/* Data table for screen readers */}
        {renderDataTable()}
      </div>
    </MetricCard>
  );
};

export default ConversionChart;
