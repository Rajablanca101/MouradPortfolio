import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Eye } from "lucide-react";
import { chartData } from "../../data/chartData";
import MetricCard from "../../MetricCard/MetricCard";
import { useDarkMode } from "../../../../../Hooks/useDarkMode";
import styles from "./AccessibilityChart.module.css";
import commonStyles from "../ChartCommon.module.css";
import cardStyles from "../../MetricCard/MetricCard.module.css";

const AccessibilityChart = () => {
  const isDarkMode = useDarkMode();

  // Define inline styles for guaranteed consistency
  const metricValueStyle = {
    fontSize: "2rem",
    fontWeight: isDarkMode ? 700 : 800,
    color: isDarkMode ? "#8eb5e2" : "#4a6090",
  };

  const metricLabelStyle = {
    fontSize: "14px",
    fontWeight: 600,
    color: isDarkMode ? "#d1d5db" : "#64748b",
    textTransform: "uppercase" as const,
    letterSpacing: "0.05em",
  };

  const legendTextStyle = {
    fontSize: "12px",
    fontWeight: 500,
    color: isDarkMode ? "#e2e8f0" : "#475569",
    whiteSpace: "nowrap",
    letterSpacing: "0.025em",
    lineHeight: 1.2,
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div
          className={`${commonStyles.tooltip} ${
            isDarkMode ? commonStyles.dark : commonStyles.light
          }`}
        >
          <div className={commonStyles.tooltipYear}>{data.issue}</div>
        </div>
      );
    }
    return null;
  };

  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    outerRadius,
    affected,
  }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 8;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill={isDarkMode ? "#e2e8f0" : "#1e293b"}
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
        fontSize="14"
        fontWeight="500"
      >
        {`${affected}%`}
      </text>
    );
  };

  return (
    <MetricCard 
      title="Accessibility Issues Distribution"
      icon={undefined}
      onClick={undefined}
      className={cardStyles.accessibilityCard}
      aria-label="Accessibility issues distribution metrics and chart"
      aria-describedby="accessibility-description"
    >
      <div className={styles.container}>
        <span className={styles.srOnly}>
          Pie chart showing accessibility issues distribution. 60% of users need
          support, 40% do not need support.
        </span>

        <div className={styles.header}>
          <div className={styles.metric}>
            <div style={metricValueStyle}>60%</div>
            <div style={metricLabelStyle}>NEEDS support</div>
          </div>
          <div className={styles.metric}>
            <div style={metricValueStyle}>40%</div>
            <div style={metricLabelStyle}>Need Support</div>
          </div>
        </div>

        <div
          role="img"
          aria-label="Accessibility issues distribution pie chart"
        >
          <ResponsiveContainer width="100%" height={240}>
            <PieChart margin={{ top: 10, right: 30, bottom: 20, left: 30 }}>
              <Pie
                data={chartData.accessibility}
                cx="50%"
                cy="42%"
                innerRadius={60}
                outerRadius={90}
                dataKey="affected"
                labelLine={false}
                label={renderCustomizedLabel}
                stroke={isDarkMode ? "#1a1a2e" : "#ffffff"}
                strokeWidth={2}
                role="group"
                aria-label="Accessibility issues by percentage"
              >
                {chartData.accessibility.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.fill}
                    aria-label={`${entry.issue}: ${entry.affected}%`}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} cursor={false} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className={styles.legend} role="list" aria-label="Chart legend">
          {chartData.accessibility.map((item, index) => (
            <div key={index} className={styles.legendItem} role="listitem">
              <div
                className={styles.legendColor}
                style={{ backgroundColor: item.fill }}
                aria-hidden="true"
              />
              <span style={legendTextStyle}>{item.issue}</span>
            </div>
          ))}
        </div>

        {/* Hidden summary for screen readers */}
        <div
          className={styles.srOnly}
          role="region"
          aria-label="Chart data summary"
        >
          <h3>Accessibility Issues Summary</h3>
          <ul>
            {chartData.accessibility.map((item, index) => (
              <li key={index}>
                {item.issue}: {item.affected}% affected
              </li>
            ))}
          </ul>
        </div>
      </div>
    </MetricCard>
  );
};

export default AccessibilityChart;
