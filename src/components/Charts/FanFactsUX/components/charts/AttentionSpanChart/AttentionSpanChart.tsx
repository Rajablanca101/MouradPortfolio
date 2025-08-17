import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Clock } from "lucide-react";
import { chartData } from "../../data/chartData";
import MetricCard from "../../MetricCard/MetricCard";
import { useDarkMode } from "../../../../../Hooks/useDarkMode";
import styles from "./AttentionSpanChart.module.css";
import cardStyles from "../../MetricCard/MetricCard.module.css";

const AttentionSpanChart = () => {
  const isDarkMode = useDarkMode();

  // Define inline styles for guaranteed consistency
  const metricValueStyle = {
    fontSize: '2rem',
    fontWeight: isDarkMode ? 700 : 800,
    color: isDarkMode ? '#8eb5e2' : '#4a6090',
  };

  const metricLabelStyle: React.CSSProperties = {
    fontSize: '14px',
    fontWeight: 600,
    color: isDarkMode ? '#d1d5db' : '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  };

  const legendTextStyle = {
    fontSize: '12px',
    fontWeight: 500,
    color: isDarkMode ? '#e2e8f0' : '#475569',
    whiteSpace: 'nowrap',
    letterSpacing: '0.025em',
    lineHeight: 1.2,
  };

  const CustomTooltip = ({ active = false, payload = [], label = '' }: { active?: boolean; payload?: any[]; label?: string }) => {
    if (active && payload && payload.length) {
      return (
        <div className={styles.tooltip} role="tooltip" aria-live="polite">
          <div className={styles.tooltipContent}>
            <span className={styles.tooltipLabel}>{label}:</span>
            <span className={styles.tooltipValue}>{payload[0].value}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomBar = (props) => {
    const { fill, x, y, width, height, payload } = props;
    const [isHovered, setIsHovered] = React.useState(false);

    return (
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={isHovered ? "#8eb5e2" : fill}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ cursor: "pointer" }}
      />
    );
  };

  // Generate accessible data summary for screen readers
  const generateDataSummary = () => {
    if (!chartData.attentionSpan) return "";

    const summary = chartData.attentionSpan
      .map((item) => `${item.timeRange}: ${item.percentage}%`)
      .join(", ");

    return `User attention span data: ${summary}. 55% of users stay beyond 8 seconds, 15% are committed users.`;
  };

  return (
    <MetricCard 
      title="User Attention Span in seconds"
      icon={undefined}
      onClick={undefined}
      className={cardStyles.attentionCard}
      aria-label="User Attention Span metric"
      aria-describedby="chart-description"
    >
      <div className={styles.container}>
        {/* Added screen reader accessible description */}
        <div
          id="chart-description"
          className={styles.srOnly}
          aria-label="Chart description"
        >
          {generateDataSummary()}
        </div>

        <div className={styles.header}>
          <div className={styles.metric}>
            <div style={metricValueStyle} aria-label="55 percent">
              55%
            </div>
            <div style={metricLabelStyle}>Stay Beyond 8s</div>
          </div>
          <div className={styles.metric}>
            <div style={metricValueStyle} aria-label="15 percent">
              15%
            </div>
            <div style={metricLabelStyle}>Committed Users</div>
          </div>
        </div>

        {/* Added proper ARIA labels and roles for chart container */}
        <div
          className={styles.chartWrapper}
          role="img"
          aria-labelledby="chart-title"
          aria-describedby="chart-description"
        >
          <h3 id="chart-title" className={styles.srOnly}>
            User Attention Span Distribution Chart
          </h3>

          <ResponsiveContainer width="100%" height={350}>
            <BarChart
              data={chartData.attentionSpan}
              margin={{ top: 60, right: 30, left: 6, bottom: 40 }}
              maxBarSize={28}
            >
              <XAxis
                dataKey="timeRange"
                angle={-45}
                textAnchor="end"
                height={60}
                tick={{
                  fill: isDarkMode ? "#cbd5e1" : "#475569",
                  fontSize: 12,
                }}
                axisLine={{ stroke: isDarkMode ? "#64748b" : "#cbd5e1" }}
              />
              <YAxis
                label={{
                  value: "Percentage of people",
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
                tickCount={6}
                domain={[0, "dataMax"]}
              />
              <Tooltip content={<CustomTooltip />} cursor={false} />
              <Bar dataKey="percentage" fill="#5679b4" shape={<CustomBar />} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Added text-based legend for screen readers */}
        <div className={styles.legend} role="group" aria-label="Chart legend">
          <div className={styles.legendItem}>
            <div
              className={styles.legendColor}
              style={{ backgroundColor: "#5679b4" }}
              aria-hidden="true"
            ></div>
            <span style={legendTextStyle}>
              User Attention Span Distribution
            </span>
          </div>
        </div>

        {/* Hidden summary for screen readers */}
        <div
          className={styles.srOnly}
          role="region"
          aria-label="Chart data summary"
        >
          <h4>Attention Span Summary</h4>
          <ul>
            {chartData.attentionSpan.map((item, index) => (
              <li key={index}>
                {item.timeRange}: {item.percentage}% of users
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MetricCard>
  );
};

export default AttentionSpanChart;