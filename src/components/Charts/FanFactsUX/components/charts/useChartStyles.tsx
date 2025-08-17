// hooks/useChartStyles.js
import { useMemo } from "react";
import { useDarkMode } from "../../../../../components/Hooks/useDarkMode";

export const useChartStyles = () => {
  const isDarkMode = useDarkMode();

  const styles = useMemo(
    () => ({
      metricValue: {
        fontSize: "2rem",
        fontWeight: isDarkMode ? 700 : 800,
        color: isDarkMode ? "#8eb5e2" : "#4a6090",
        margin: 0,
      },
      metricLabel: {
        fontSize: "14px",
        fontWeight: 600,
        color: isDarkMode ? "#d1d5db" : "#64748b",
        textTransform: "uppercase",
        letterSpacing: "0.05em",
        marginTop: "0.25rem",
      },
      legendText: {
        fontSize: "12px",
        fontWeight: 500,
        color: isDarkMode ? "#e2e8f0" : "#475569",
        whiteSpace: "nowrap",
        letterSpacing: "0.025em",
        lineHeight: 1.2,
      },
    }),
    [isDarkMode]
  );

  return { styles, isDarkMode };
};
