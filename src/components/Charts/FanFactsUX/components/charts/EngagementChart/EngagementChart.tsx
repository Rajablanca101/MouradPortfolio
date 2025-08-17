import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { chartData } from "../../data/chartData";
import MetricCard from "../../MetricCard/MetricCard";
import { useDarkMode } from "../../../../../Hooks/useDarkMode";
import styles from "./EngagementChart.module.css";
import cardStyles from "../../MetricCard/MetricCard.module.css";

const EngagementChart = () => {
  const isDarkMode = useDarkMode();

  // Define inline styles for guaranteed consistency
  const metricValueStyle: React.CSSProperties = {
    fontSize: "1.9rem",
    fontWeight: isDarkMode ? 700 : 800,
    color: isDarkMode ? "#8eb5e2" : "#4a6090",
  };

  const metricLabelStyle: React.CSSProperties = {
    fontSize: "14px",
    fontWeight: 600,
    color: isDarkMode ? "#d1d5db" : "#64748b",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    marginTop: "0.25rem",
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div
          className={`${styles.tooltip} ${
            isDarkMode ? styles.tooltipDark : styles.tooltipLight
          }`}
        >
          {label} - {payload[0].value}%
        </div>
      );
    }
    return null;
  };

  // Generate text alternative for chart data
  const generateChartDataText = () => {
    if (!chartData.engagement) return "No data available";

    const dataPoints = chartData.engagement
      .map((point) => `${point.hour}: ${point.engagement}% engagement`)
      .join(", ");

    return `Daily engagement pattern data: ${dataPoints}. Peak engagement is 92% at 6PM.`;
  };

  return (
    <MetricCard title="Daily Engagement Pattern" className={cardStyles.engagementCard}>
      <div className={styles.container}>
        {/* Added semantic heading and proper ARIA structure */}
        <div
          className={styles.header}
          role="region"
          aria-labelledby="engagement-metrics"
        >
          <h3 id="engagement-metrics" className={styles.visuallyHidden}>
            Key Engagement Metrics
          </h3>
          <div className={styles.metric}>
            <div style={metricValueStyle} aria-label="Peak hour is 6PM">
              6PM
            </div>
            <div style={metricLabelStyle}>Peak Hour</div>
          </div>
          <div className={styles.metric}>
            <div
              style={metricValueStyle}
              aria-label="Peak engagement is 92 percent"
            >
              92%
            </div>
            <div style={metricLabelStyle}>Peak Engagement</div>
          </div>
        </div>

        <div className={styles.chartWrapper}>
          {/* Added comprehensive ARIA labels and description */}
          <div
            role="img"
            aria-labelledby="chart-title"
            aria-describedby="chart-description chart-data"
          >
            <h4 id="chart-title" className={styles.visuallyHidden}>
              Daily Engagement Pattern Chart
            </h4>
            <div id="chart-description" className={styles.visuallyHidden}>
              An area chart showing engagement percentages throughout the day
              from 12AM to 11PM. The chart shows engagement starts low at night,
              gradually increases during the day, peaks at 6PM with 92%
              engagement, then decreases towards night.
            </div>
            {/* Added complete data text alternative */}
            <div id="chart-data" className={styles.visuallyHidden}>
              {generateChartDataText()}
            </div>

            <ResponsiveContainer width="100%" height={210}>
              <AreaChart
                data={chartData.engagement}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient
                    id="engagementGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="5%" stopColor="#8eb5e2" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#8eb5e2" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  stroke={isDarkMode ? "#475569" : "#e2e8f0"}
                />
                <XAxis
                  dataKey="hour"
                  tick={{
                    fill: isDarkMode ? "#cbd5e1" : "#475569",
                    fontSize: 11,
                  }}
                  axisLine={{ stroke: isDarkMode ? "#64748b" : "#cbd5e1" }}
                />
                <YAxis
                  tick={{
                    fill: isDarkMode ? "#cbd5e1" : "#475569",
                    fontSize: 11,
                  }}
                  axisLine={{ stroke: isDarkMode ? "#64748b" : "#cbd5e1" }}
                  label={{
                    value: "% of people Engaged",
                    angle: -90,
                    position: "insideLeft",
                    style: {
                      textAnchor: "middle",
                      fill: isDarkMode ? "#cbd5e1" : "#475569",
                      fontSize: "12px",
                    },
                  }}
                />
                <Tooltip
                  content={<CustomTooltip />}
                  cursor={{
                    stroke: isDarkMode ? "#64748b" : "#cbd5e1",
                    strokeWidth: 1,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="engagement"
                  stroke="#7da6dd"
                  strokeWidth={3}
                  fill="url(#engagementGradient)"
                  dot={{
                    r: 5,
                    fill: "#7da6dd",
                    strokeWidth: 2,
                    stroke: isDarkMode ? "#fff" : "#1e293b",
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Hidden summary for screen readers */}
        <div
          className={styles.visuallyHidden}
          role="region"
          aria-label="Chart data summary"
        >
          <h4>Daily Engagement Summary</h4>
          <ul>
            {chartData.engagement.map((item, index) => (
              <li key={index}>
                {item.hour}: {item.engagement}% engagement
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MetricCard>
  );
};

export default EngagementChart;
