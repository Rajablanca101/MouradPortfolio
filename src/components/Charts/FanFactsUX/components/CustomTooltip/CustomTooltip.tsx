import React from "react";
import styles from "./CustomTooltip.module.css";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) {
    return null;
  }

  const formatValue = (entry) => {
    const percentageKeys = ["BounceRate", "Percentage", "Engagement", "Rate"];
    const shouldAddPercent = percentageKeys.includes(entry.dataKey);
    return `${entry.value}${shouldAddPercent ? "%" : ""}`;
  };

  return (
    <div 
      className={styles.tooltip}
      // Added ARIA role for proper semantic meaning
      role="tooltip"
      // Added aria-live for screen reader announcements
      aria-live="polite"
      // Added aria-label for tooltip description
      aria-label={`Chart tooltip for ${label}`}
    >
      {/* Used semantic heading for tooltip label */}
      <h4 className={styles.label}>{label}</h4>
      {/* Used semantic list for tooltip data */}
      <ul className={styles.valueList}>
        {payload.map((entry, index) => (
          <li
            key={index}
            className={styles.value}
            style={{ color: entry.color }}
          >
            {/* Added span with aria-label for screen reader context */}
            <span aria-label={`${entry.dataKey} value is ${formatValue(entry)}`}>
              {entry.dataKey}: {formatValue(entry)}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CustomTooltip;