import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Monitor } from "lucide-react";
import { chartData } from "../../data/chartData";
import MetricCard from "../../MetricCard/MetricCard";
import styles from "./DeviceUsageChart.module.css";
import cardStyles from "../../MetricCard/MetricCard.module.css";

const DeviceUsageChart = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Check for dark mode
    const checkDarkMode = () => {
      setIsDarkMode((document.body as any).classList.contains("dark-mode"));
    };

    checkDarkMode();

    // Listen for changes to dark mode
    const observer = new MutationObserver(checkDarkMode);
    observer.observe(document.body as Node, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  // Define inline styles for guaranteed consistency
  const metricValueStyle: React.CSSProperties = {
    fontSize: "2rem",
    fontWeight: isDarkMode ? 700 : 800,
    color: isDarkMode ? "#8eb5e2" : "#4a6090",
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

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          className={`${styles.tooltip} ${
            isDarkMode ? styles.tooltipDark : styles.tooltipLight
          }`}
          role="tooltip"
          aria-live="polite"
        >
          <div
            className={`${styles.tooltipLabel} ${
              isDarkMode ? styles.tooltipLabelDark : styles.tooltipLabelLight
            }`}
          >
            {label}
          </div>
          {payload.map((entry, index) => {
            const deviceName =
              entry.dataKey.charAt(0).toUpperCase() + entry.dataKey.slice(1);
            return (
              <div
                key={index}
                className={`${styles.tooltipEntry} ${
                  isDarkMode ? "" : styles.tooltipEntryLight
                }`}
              >
                <span style={{ color: entry.color }} aria-hidden="true">
                  ●
                </span>
                {deviceName}: {entry.value}%
              </div>
            );
          })}
        </div>
      );
    }
    return null;
  };

  const legendData = [
    { name: "Desktop", color: "#5679b4" },
    { name: "Mobile", color: "#7da6dd" },
    { name: "Tablet", color: "#96bce9" },
  ];

  // Generate accessible data table for screen readers
  const generateDataTable = () => {
    if (!chartData.deviceUsage) return null;

    return (
      <table
        className={styles.dataTable}
        aria-label="Device usage data by year"
      >
        <caption className={styles.tableCaption}>
          Device Usage Trends from 2020 to 2024 (Percentage)
        </caption>
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col">Desktop</th>
            <th scope="col">Mobile</th>
            <th scope="col">Tablet</th>
          </tr>
        </thead>
        <tbody>
          {chartData.deviceUsage.map((data, index) => (
            <tr key={index}>
              <th scope="row">{data.year}</th>
              <td>{data.desktop}%</td>
              <td>{data.mobile}%</td>
              <td>{data.tablet}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  return (
    <MetricCard title="Device Usage Trends (2020-2024)" className={cardStyles.deviceUsageCard}>
      <div className={styles.container}>
        {/* Add proper semantic structure with headings */}
        <section aria-labelledby="device-usage-heading">
          <h3 id="device-usage-heading" className={styles.visuallyHidden}>
            Device Usage Statistics
          </h3>

          <div
            className={styles.header}
            role="region"
            aria-label="Current device usage summary"
          >
            <div className={styles.metric}>
              <div style={metricValueStyle} aria-label="60 percent">
                60%
              </div>
              <div style={metricLabelStyle}>Mobile User</div>
            </div>
            <div className={styles.metric}>
              <div style={metricValueStyle} aria-label="32 percent">
                32%
              </div>
              <div style={metricLabelStyle}>Desktop Users</div>
            </div>
            <div className={styles.metric}>
              <div style={metricValueStyle} aria-label="8 percent">
                8%
              </div>
              <div style={metricLabelStyle}>Tablet Users</div>
            </div>
          </div>

          {/* Add proper ARIA labels and roles for chart */}
          <div className={styles.chartContainer}>
            <div
              role="img"
              aria-labelledby="chart-title"
              aria-describedby="chart-description"
              className={styles.chartFocusContainer}
            >
              <h4 id="chart-title" className={styles.visuallyHidden}>
                Device Usage Line Chart
              </h4>
              <p id="chart-description" className={styles.visuallyHidden}>
                Line chart showing device usage trends from 2020 to 2024. Mobile
                usage increased from 45% to 60%, desktop usage decreased from
                48% to 32%, and tablet usage remained stable around 7-8%.
              </p>

              <ResponsiveContainer width="100%" height={240}>
                <LineChart
                  data={chartData.deviceUsage}
                  margin={{ top: 20, right: 30, left: 0, bottom: 20 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={isDarkMode ? "#475569" : "#e2e8f0"}
                  />
                  <XAxis
                    dataKey="year"
                    tick={{
                      fill: isDarkMode ? "#cbd5e1" : "#475569",
                      fontSize: 12,
                    }}
                    axisLine={{ stroke: isDarkMode ? "#64748b" : "#cbd5e1" }}
                  />
                  <YAxis
                    label={{
                      value: "Usage %",
                      angle: -90,
                      position: "insideLeft",
                      style: {
                        textAnchor: "middle",
                        fill: isDarkMode ? "#cbd5e1" : "#475569",
                        fontSize: "12px",
                      },
                    }}
                    tick={{
                      fill: isDarkMode ? "#cbd5e1" : "#475569",
                      fontSize: 12,
                    }}
                    axisLine={{ stroke: isDarkMode ? "#64748b" : "#cbd5e1" }}
                  />
                  <Tooltip content={<CustomTooltip />} />

                  <Line
                    type="monotone"
                    dataKey="desktop"
                    stroke="#5679b4"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#5679b4" }}
                    activeDot={{ r: 6, fill: "#5679b4" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="mobile"
                    stroke="#7da6dd"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#7da6dd" }}
                    activeDot={{ r: 6, fill: "#7da6dd" }}
                  />
                  <Line
                    type="monotone"
                    dataKey="tablet"
                    stroke="#96bce9"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#96bce9" }}
                    activeDot={{ r: 6, fill: "#96bce9" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Enhanced legend with proper ARIA labels - FIXED STRUCTURE */}
          <h4 className={styles.visuallyHidden}>Legend</h4>
          <div className={styles.legend} role="list" aria-label="Chart legend">
            {legendData.map((item, index) => (
              <div
                key={index}
                className={styles.legendItem}
                role="listitem"
                aria-label={`${item.name} data series, color ${item.color}`}
              >
                <div
                  className={styles.legendColor}
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                <span style={legendTextStyle}>{item.name}</span>
              </div>
            ))}
          </div>

          {/* Provide accessible data table alternative */}
          {generateDataTable()}
        </section>
      </div>
    </MetricCard>
  );
};

export default DeviceUsageChart;