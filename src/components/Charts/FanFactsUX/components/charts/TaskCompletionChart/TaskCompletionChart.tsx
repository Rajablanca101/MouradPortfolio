import React, { useState, useEffect } from "react";
import { chartData } from "../../data/chartData";
import MetricCard from "../../MetricCard/MetricCard";
import { useDarkMode } from "../../../../../Hooks/useDarkMode";
import styles from "./TaskCompletionChart.module.css";
import cardStyles from "../../MetricCard/MetricCard.module.css";

declare const requestAnimationFrame: any;

const TaskCompletionChart = () => {
  const [animationProgress, setAnimationProgress] = useState<number>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const isDarkMode = useDarkMode();

  // Define inline styles for guaranteed consistency
  const metricValueStyle: React.CSSProperties = {
    fontSize: "2rem",
    fontWeight: isDarkMode ? 700 : 800,
    color: isDarkMode ? "#8eb5e2" : "#4a6090",
    marginBottom: "8px",
    animation: "pulse 2s ease-out",
  };

  const metricLabelStyle: React.CSSProperties = {
    fontSize: "14px",
    fontWeight: 600,
    color: isDarkMode ? "#d1d5db" : "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  };

  const legendTextStyle: React.CSSProperties = {
    fontSize: "12px",
    fontWeight: 500,
    color: isDarkMode ? "#e2e8f0" : "#475569",
    whiteSpace: "nowrap",
    letterSpacing: "0.025em",
    lineHeight: 1.2,
  };

  useEffect(() => {
    const startTime = Date.now();
    const duration = 1500;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3);

      setAnimationProgress(easeProgress);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    animate();
  }, []);

  const total = chartData.taskCompletion.reduce(
    (sum, item) => sum + item.value,
    0
  );
  const successRate = 78;

  const createArcPath = (centerX: number, centerY: number, radius: number, startAngle: number, endAngle: number) => {
    const startAngleRad = ((startAngle - 90) * Math.PI) / 180;
    const endAngleRad = ((endAngle - 90) * Math.PI) / 180;

    const x1 = centerX + radius * Math.cos(startAngleRad);
    const y1 = centerY + radius * Math.sin(startAngleRad);
    const x2 = centerX + radius * Math.cos(endAngleRad);
    const y2 = centerY + radius * Math.sin(endAngleRad);

    const largeArc = endAngle - startAngle > 180 ? 1 : 0;

    return `M ${centerX} ${centerY} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
  };

  const handleKeyDown = (event: React.KeyboardEvent, index: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      // Handle segment selection/interaction here
      console.log(`Selected segment: ${chartData.taskCompletion[index].name}`);
    }
  };

  const renderChart = () => {
    const centerX = 140;
    const centerY = 140;
    const radius = 80;
    let currentAngle = 0;

    return (
      <div className={styles.chartContainer}>
        {/* Add chart description for screen readers */}
        <div className={styles.srOnly}>
          Task completion chart showing {chartData.taskCompletion.length}{" "}
          categories with overall success rate of {successRate}%.
        </div>

        <svg
          viewBox="0 0 280 280"
          className={styles.svg}
          role="img"
          aria-labelledby="chart-title"
        >
          <title id="chart-title">Task Completion Rate Chart</title>

          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            fill="none"
            stroke={
              isDarkMode ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.1)"
            }
            strokeWidth="2"
          />

          {chartData.taskCompletion.map((item, index) => {
            const angle = (item.value / total) * 360 * animationProgress;
            const startAngle = currentAngle;
            const endAngle = currentAngle + angle;
            const isHovered = hoveredIndex === index;
            const isFocused = focusedIndex === index;

            currentAngle += angle;

            if (angle === 0) return null;

            // Create accessible name for the segment
            const accessibleName = `${item.name}: ${item.value}% of tasks. Click to view details.`;

            return (
              <g key={index}>
                <path
                  d={createArcPath(
                    centerX,
                    centerY,
                    radius,
                    startAngle,
                    endAngle
                  )}
                  fill={item.color}
                  stroke={
                    isDarkMode
                      ? "rgba(0, 0, 0, 0.8)"
                      : "rgba(255, 255, 255, 0.8)"
                  }
                  strokeWidth="2"
                  className={styles.segment}
                  style={{
                    filter:
                      isHovered || isFocused
                        ? "brightness(1.2)"
                        : "brightness(1)",
                    cursor: "pointer",
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  role="button"
                  tabIndex={0}
                  onFocus={() => setFocusedIndex(index)}
                  onBlur={() => setFocusedIndex(null)}
                  onKeyDown={(event) => handleKeyDown(event, index)}
                  aria-label={accessibleName}
                />
                <title>{accessibleName}</title>
              </g>
            );
          })}

          {animationProgress > 0.8 &&
            chartData.taskCompletion.map((item, index) => {
              const angle = (item.value / total) * 360;
              if (angle < 15) return null;

              const startAngle = chartData.taskCompletion
                .slice(0, index)
                .reduce((sum, data) => sum + (data.value / total) * 360, 0);
              const midAngle = startAngle + angle / 2;
              const labelRadius = radius + 35;
              const midAngleRad = ((midAngle - 90) * Math.PI) / 180;
              const labelX = centerX + labelRadius * Math.cos(midAngleRad);
              const labelY = centerY + labelRadius * Math.sin(midAngleRad);

              return (
                <text
                  key={`label-${index}`}
                  x={labelX}
                  y={labelY}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill={isDarkMode ? "#ffffff" : "#1e293b"}
                  fontSize="12"
                  fontWeight="600"
                  aria-hidden="true"
                >
                  {item.value}%
                </text>
              );
            })}
        </svg>
      </div>
    );
  };

  return (
    <MetricCard 
      title="Task Completion Rate"
      icon={undefined}
      onClick={undefined}
      className={cardStyles.taskCompletionCard}
      aria-label="Task completion rate metrics and chart"
      aria-describedby="task-completion-description"
    >
      <div className={styles.container}>
        {/* Add proper heading hierarchy */}
        <header className={styles.header}>
          <div className={styles.metric}>
            <div
              style={metricValueStyle}
              aria-live="polite"
              aria-label={`Overall success rate: ${Math.round(
                successRate * animationProgress
              )} percent`}
            >
              {Math.round(successRate * animationProgress)}%
            </div>
            <div style={metricLabelStyle}>Overall Success Rate</div>
          </div>
        </header>

        {/* Add main chart section with proper landmark */}
        <section aria-labelledby="chart-section-title">
          <h3 id="chart-section-title" className={styles.srOnly}>
            Task Completion Chart
          </h3>
          {renderChart()}
        </section>

        {/* Add proper legend structure with navigation list */}
        <section aria-labelledby="legend-title">
          <h3 id="legend-title" className={styles.srOnly}>
            Chart Legend
          </h3>
          <ul className={styles.legend} role="list">
            {chartData.taskCompletion.map((item, index) => (
              <li
                key={index}
                className={`${styles.legendItem} ${
                  hoveredIndex === index ? styles.highlighted : ""
                }`}
                role="listitem"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                style={{ opacity: animationProgress > 0.6 ? 1 : 0 }}
              >
                <div
                  className={styles.legendColor}
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span style={legendTextStyle}>
                  {item.name}: {item.value}%
                </span>
              </li>
            ))}
          </ul>
        </section>

        {/* Add accessible data table alternative */}
        <section aria-labelledby="data-table-title" className={styles.srOnly}>
          <h3 id="data-table-title">Task Completion Data Table</h3>
          <table>
            <caption>Task completion rates by category</caption>
            <thead>
              <tr>
                <th scope="col">Category</th>
                <th scope="col">Completion Rate</th>
              </tr>
            </thead>
            <tbody>
              {chartData.taskCompletion.map((item, index) => (
                <tr key={index}>
                  <td>{item.name}</td>
                  <td>{item.value}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {hoveredIndex !== null && (
          <div className={styles.tooltip} role="tooltip" aria-live="polite">
            {chartData.taskCompletion[hoveredIndex].name}
          </div>
        )}
      </div>
    </MetricCard>
  );
};

export default TaskCompletionChart;