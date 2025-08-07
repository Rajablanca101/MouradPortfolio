import React, { useState, useEffect, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useDarkMode } from "../../Hooks/useDarkMode";

declare var document: Document;
declare var window: Window;

// Import both common and component-specific styles
import commonStyles from "../CommonFunFacts.module.css";
import styles from "./FunFactsBranding.module.css";

const FunFactsBranding = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeChart, setActiveChart] = useState<string | null>(null);
  const [isSourcesExpanded, setIsSourcesExpanded] = useState(false);
  const [isMouseClick, setIsMouseClick] = useState(false);
  const [hoveredRevenueIndex, setHoveredRevenueIndex] = useState<number | null>(null);
  const isDarkMode = useDarkMode();
  const skipToFooterRef = useRef<HTMLAnchorElement>(null);
  const dataSourcesSectionRef = useRef<HTMLDivElement>(null);
  const isInitialLoad = useRef(true);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    (window as any).addEventListener("resize", checkMobile);

    return () => {
      (window as any).removeEventListener("resize", checkMobile);
    };
  }, []);

  // Focus management when arriving at data sources section
  useEffect(() => {
    // Function to handle focus when arriving at data sources toggle
    const handleFocus = () => {
      // Only proceed if not initial load
      if (isInitialLoad.current) return;

      // Small delay to ensure DOM is ready
      setTimeout(() => {
        // Add glow class to the toggle button
        const dataSourcesToggle = (document as any).getElementById("sources-heading");
        if (dataSourcesToggle) {
          console.log("Found toggle button, adding glow class");
          (dataSourcesToggle as any).classList.add(styles.maintainGlow);

          // Remove the glow class after a delay
          setTimeout(() => {
            (dataSourcesToggle as any).classList.remove(styles.maintainGlow);
            console.log("Removed glow class");

            // Then focus the skip to footer link
            if (skipToFooterRef.current) {
              (skipToFooterRef.current as any).focus();
            }
          }, 3000); // Keep glow for 3 seconds
        }
      }, 100);
    };

    // Listen for focus on the data sources toggle button
    const dataSourcesToggle = (document as any).getElementById("sources-heading");
    if (dataSourcesToggle) {
      // Add event listener for focus
      const handleToggleFocus = (e) => {
        // Check if it's keyboard focus and not initial load
        if (!isInitialLoad.current) {
          handleFocus();
        }
      };

      (dataSourcesToggle as any).addEventListener("focus", handleToggleFocus);

      // Check if focus came from user interaction (not automatic)
      if (
        (document as any).activeElement === dataSourcesToggle &&
        !isInitialLoad.current
      ) {
        handleFocus();
      }

      // Cleanup
      return () => {
        (dataSourcesToggle as any).removeEventListener("focus", handleToggleFocus);
      };
    }

    // Listen for navigation to this section (e.g., from skip links or anchors)
    const handleHashChange = () => {
      if (
        (window as any).location.hash === "#data-sources-section" ||
        (window as any).location.hash === "#sources-heading"
      ) {
        handleFocus();
      }
    };

    (window as any).addEventListener("hashchange", handleHashChange);

    // Check if we arrived here via a hash on load
    if (
      ((window as any).location.hash === "#data-sources-section" ||
        (window as any).location.hash === "#sources-heading") &&
      !isInitialLoad.current
    ) {
      handleFocus();
    }

    // Also check for data attribute that indicates internal navigation
    const checkNavigatedTo = () => {
      const dataSourcesSection = (document as any).getElementById(
        "data-sources-section"
      );
      if (
        dataSourcesSection &&
        dataSourcesSection.getAttribute("data-navigated-to") === "true"
      ) {
        handleFocus();
        // Reset the attribute
        dataSourcesSection.removeAttribute("data-navigated-to");
      }
    };

    // Check periodically for navigation marker
    const intervalId = setInterval(checkNavigatedTo, 100);

    // Mark that initial load is complete after a short delay
    setTimeout(() => {
      isInitialLoad.current = false;
    }, 500);

    return () => {
      (window as any).removeEventListener("hashchange", handleHashChange);
      clearInterval(intervalId);
    };
  }, []);

  // Auto-expand data sources when tabbing through
  useEffect(() => {
    let tabCount = 0;
    let lastActiveElement: HTMLElement | null = null;

    const handleKeyDown = (e) => {
      const sourcesButton = (document as any).getElementById("sources-heading");

      if (e.key === "Tab" && !e.shiftKey) {
        // Check if we're on the sources button
        if ((document as any).activeElement === sourcesButton) {
          // First tab from sources button
          if (tabCount === 0) {
            tabCount = 1;
            lastActiveElement = sourcesButton;
          }
        } else if (tabCount === 1 && lastActiveElement === sourcesButton) {
          // Second tab - expand the content
          e.preventDefault();
          setIsSourcesExpanded(true);
          tabCount = 0;
          lastActiveElement = null;

          // Focus on the first link in the expanded content after a short delay
          setTimeout(() => {
            const firstLink = (document as any).querySelector(
              "#sources-content a, #sources-content button"
            );
            if (firstLink) {
              (firstLink as HTMLElement).focus();
            }
          }, 100);
        } else {
          // Reset if we're not in the expected sequence
          tabCount = 0;
          lastActiveElement = null;
        }
      } else if (e.key === "Tab" && e.shiftKey) {
        // Reset on shift+tab
        tabCount = 0;
        lastActiveElement = null;
      } else if (e.key !== "Tab") {
        // Reset on any other key
        tabCount = 0;
        lastActiveElement = null;
      }
    };

    (document as any).addEventListener("keydown", handleKeyDown);

    return () => {
      (document as any).removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Handle skip to footer - matching Header style
  const handleSkipToFooter = (e) => {
    e.preventDefault();

    // Hide the skip link by blurring it
    (e.target as any).blur();

    const footerSection = (document as any).getElementById("footer-section");
    if (footerSection) {
      // Scroll to footer
      footerSection.scrollIntoView({ behavior: "smooth", block: "start" });

      // Focus the footer section first to trigger its glow effect
      setTimeout(() => {
        (footerSection as HTMLElement).focus();
      }, 500); // Delay to allow smooth scroll to complete
    }
  };

  // Enhanced data with better labels and improved structure
  const brandConsistencyImpact = [
    {
      category: "A",
      fullCategory: "10%+ Revenue Growth",
      consistent: 68,
      inconsistent: 32,
      description: "Brands achieving 10% or higher revenue growth",
    },
    {
      category: "B",
      fullCategory: "20%+ Revenue Growth",
      consistent: 33,
      inconsistent: 15,
      description: "Brands achieving 20% or higher revenue growth",
    },
    {
      category: "C",
      fullCategory: "Brand Visibility (Excellent)",
      consistent: 75,
      inconsistent: 25,
      description: "Brands rated as having excellent market visibility",
    },
    {
      category: "D",
      fullCategory: "Market Confusion Issues",
      consistent: 29,
      inconsistent: 71,
      description: "Brands experiencing market confusion problems",
    },
    {
      category: "E",
      fullCategory: "Off-Brand Content",
      consistent: 19,
      inconsistent: 81,
      description:
        "Brands producing content that doesn't align with brand identity",
    },
  ];

  // Revenue impact data from branding
  const revenueImpactData = [
    {
      metric: "Revenue boost from branding",
      percentage: 23,
      color: "#ef4444",
    },
    {
      metric: "Brand strength drives growth",
      multiplier: 2.5,
      color: "#3b82f6",
    },
    {
      metric: "Strong brands sell more",
      multiplier: 3.0,
      color: "#10b981",
    },
    {
      metric: "Storytelling adds value",
      percentage: 20,
      color: "#f59e0b",
    },
    {
      metric: "Clear positioning boosts share",
      multiplier: 2.5,
      color: "#8b5cf6",
    },
  ];

  // Emotion-driven purchase data
  const emotionPurchaseData = [
    { emotion: "Reviews & Ratings", percentage: 93, fill: "#3b82f6" },
    { emotion: "Price/Value", percentage: 83, fill: "#ef4444" },
    { emotion: "Data Protection", percentage: 83, fill: "#10b981" },
    { emotion: "Product Quality", percentage: 79, fill: "#f59e0b" },
    { emotion: "Brand Connection", percentage: 76, fill: "#8b5cf6" },
  ];

  // Dynamic tooltip styles based on dark/light mode
  const tooltipStyle = {
    backgroundColor: isDarkMode
      ? "rgba(15, 23, 42, 0.95)"
      : "rgba(255, 255, 255, 0.95)",
    border: isDarkMode
      ? "1px solid rgba(148, 163, 184, 0.2)"
      : "1px solid rgba(226, 232, 240, 0.8)",
    borderRadius: "8px",
    padding: "12px 16px",
    boxShadow: isDarkMode
      ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
      : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    backdropFilter: "blur(8px)",
  };

  const CustomTooltip = ({ active, payload, label }: {active?: boolean, payload?: any[], label?: string}) => {
    if (active && payload && payload.length) {
      return (
        <div style={tooltipStyle}>
          {payload.map((entry, index) => (
            <p
              key={index}
              className={`${commonStyles.tooltipText} ${
                !isDarkMode ? commonStyles.lightMode : ""
              }`}
            >
              {entry.value}%
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  // Chart axis and label colors based on mode
  const axisColor = isDarkMode ? "#94a3b8" : "#64748b";
  const tickColor = isDarkMode ? "white" : "#334155";
  const labelColor = isDarkMode ? "#94a3b8" : "#64748b";

  const statColors = {
    Red: "#fb7185",
    Blue: "#60a5fa",
    Green: "#34d399",
    Violet: "#a78bfa",
    Amber: "#fbbf24",
    Indigo: "#818cf8",
    Teal: "#2dd4bf",
    Cyan: "#22d3ee",
  };

  const statsData = [
    {
      number: "85%",
      color: "Red",
      text: "of purchasing decisions are influenced by color",
      footnote: "1",
    },
    {
      number: "100ms",
      color: "Blue",
      text: "100ms average time to form first impressions online",
      footnote: "2",
    },
    {
      number: "3.5x",
      color: "Green",
      text: "more likely to trust brands with consistent visual identity",
      footnote: "3",
    },
    {
      number: "23%",
      color: "Violet",
      text: "revenue growth linked to brand consistency",
      footnote: "4",
    },
    {
      number: "75%",
      color: "Amber",
      text: "of consumers judge credibility based on visual design",
      footnote: "5",
    },
    {
      number: "2x",
      color: "Indigo",
      text: "higher customer retention for emotionally connected brands",
      footnote: "6",
    },
    {
      number: "323%",
      color: "Teal",
      text: " better performance with illustrations vs. text only",
      footnote: "7",
    },
    {
      number: "50%",
      color: "Cyan",
      text: "of the brain's cortex is dedicated to visual processing",
      footnote: "8",
    },
  ];

  // Generate text descriptions for screen readers
  const brandConsistencyDescription = brandConsistencyImpact
    .map(
      (item) =>
        `${item.fullCategory}: Consistent brands ${item.consistent}%, Inconsistent brands ${item.inconsistent}%`
    )
    .join(". ");

  const revenueImpactDescription = revenueImpactData
    .map((item) => {
      const value = item.percentage
        ? `${item.percentage}%`
        : `${item.multiplier}x`;
      return `${item.metric}: ${value}`;
    })
    .join(". ");

  const emotionDataDescription = emotionPurchaseData
    .map((item) => `${item.emotion}: ${item.percentage}%`)
    .join(". ");

  return (
    <div
      id="fun-facts-section"
      className={`${commonStyles.container} ${
        isDarkMode ? "" : commonStyles.lightMode
      }`}
    >
      <div
        className={`${commonStyles.pageContainer} ${
          isMobile ? commonStyles.pageContainerMobile : ""
        }`}
      >
        <header className={commonStyles.pageHeader}>
          <h1
            className={`${commonStyles.pageTitle} ${
              !isDarkMode ? commonStyles.lightMode : ""
            }`}
          >
            Branding Fun Facts
          </h1>
        </header>

        <main>
          {/* Charts Section */}
          <section
            className={`${commonStyles.chartsGrid} ${
              isMobile ? commonStyles.chartsGridMobile : ""
            }`}
            aria-labelledby="charts-heading"
          >
            <h2 id="charts-heading" className={commonStyles.srOnly}>
              Data Visualizations
            </h2>

            {/* Brand Consistency Impact Chart */}
            <div
              className={`${commonStyles.chartCard} ${
                !isDarkMode ? commonStyles.lightMode : ""
              }`}
              onMouseEnter={() => setActiveChart("consistency")}
              onMouseLeave={() => setActiveChart(null)}
              role="group"
              aria-label="Brand consistency impact bar chart showing consistent vs inconsistent brands across key performance metrics"
            >
              <div className={commonStyles.chartHeader}>
                <h3
                  id="consistency-title"
                  className={`${commonStyles.chartTitle} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  } ${commonStyles.chartTitleRed} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  BRAND CONSISTENCY IMPACT
                </h3>
                <p
                  id="consistency-desc"
                  className={`${commonStyles.chartSubtitle} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  Consistent vs inconsistent brands across key performance
                  metrics and business outcomes.
                </p>
              </div>

              <span className={commonStyles.srOnly}>
                Bar chart comparing brand consistency impact:{" "}
                {brandConsistencyDescription}
              </span>

              <div>
                {/* Enhanced Category Legend - Moved Above Chart */}
                <div
                  className={`${styles.categoryLegend} ${
                    !isDarkMode ? styles.categoryLegendLight : ""
                  } ${isMobile ? styles.mobile : styles.desktop}`}
                  role="list"
                  aria-label="Chart categories legend"
                >
                  {brandConsistencyImpact.map((item) => (
                    <div
                      key={item.category}
                      className={styles.categoryLegendItem}
                      role="listitem"
                    >
                      <span
                        className={`${styles.categoryLegendKey} ${
                          !isDarkMode ? styles.categoryLegendKeyLight : ""
                        }`}
                      >
                        {item.category}:
                      </span>
                      <span
                        className={`${styles.categoryLegendValue} ${
                          !isDarkMode ? styles.categoryLegendValueLight : ""
                        }`}
                      >
                        {item.fullCategory}
                      </span>
                    </div>
                  ))}
                </div>

                <ResponsiveContainer width="100%" height={320}>
                  <BarChart
                    data={brandConsistencyImpact}
                    role="img"
                    aria-label="Bar chart of brand consistency impact"
                  >
                    <XAxis
                      dataKey="category"
                      fontSize={13}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: tickColor }}
                      height={35}
                      interval={0}
                    />
                    <YAxis
                      fontSize={11}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: tickColor }}
                      domain={[0, 100]}
                      label={{
                        value: "Percentage (%)",
                        angle: -90,
                        position: "insideLeft",
                        offset: 10,
                        style: {
                          textAnchor: "middle",
                          fill: labelColor,
                          fontSize: "12px",
                          fontWeight: "500",
                        },
                      }}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={false} />
                    <Legend
                      wrapperStyle={{
                        fontSize: "12px",
                        paddingTop: "16px",
                      }}
                      formatter={(value) => (
                        <span
                          style={{ color: isDarkMode ? "#ffffff" : "#1e293b" }}
                        >
                          {value === "consistent"
                            ? "Consistent Brands"
                            : "Inconsistent Brands"}
                        </span>
                      )}
                    />
                    <Bar
                      dataKey="consistent"
                      fill="#34d399"
                      radius={[10, 10, 0, 0]}
                      name="consistent"
                      barSize={15}
                      role="group"
                      aria-label="Consistent brands percentages"
                    />
                    <Bar
                      dataKey="inconsistent"
                      fill=" #bb01ff"
                      radius={[10, 10, 0, 0]}
                      name="inconsistent"
                      barSize={15}
                      role="group"
                      aria-label="Inconsistent brands percentages"
                    />
                  </BarChart>
                </ResponsiveContainer>

                {/* Hidden summary for screen readers */}
                <div
                  className={commonStyles.srOnly}
                  role="region"
                  aria-label="Chart data summary"
                >
                  <h4>Brand Consistency Impact Summary</h4>
                  <ul>
                    {brandConsistencyImpact.map((item, index) => (
                      <li key={index}>
                        {item.fullCategory}: Consistent brands {item.consistent}
                        %, Inconsistent brands {item.inconsistent}%
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Revenue Impact Chart */}
            <div
              className={`${commonStyles.chartCard} ${
                !isDarkMode ? commonStyles.lightMode : ""
              }`}
              onMouseEnter={() => setActiveChart("revenue")}
              onMouseLeave={() => setActiveChart(null)}
              role="group"
              aria-label="Revenue impact metrics showing how branding affects business growth"
            >
              <div className={commonStyles.chartHeader}>
                <h3
                  id="revenue-title"
                  className={`${commonStyles.chartTitle} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  } ${commonStyles.chartTitleGreen} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  REVENUE IMPACT METRICS
                </h3>
                <p
                  id="revenue-desc"
                  className={`${commonStyles.chartSubtitle} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  Strong branding drives 20-25% revenue growth and 2.5x faster
                  business expansion.
                </p>
              </div>

              <span className={commonStyles.srOnly}>
                Revenue impact visualization showing: {revenueImpactDescription}
              </span>

              <div>
                <div className={styles.revenueContainer}>
                  {revenueImpactData.map((item, index) => {
                    const maxValue = 30;
                    let barWidth, displayValue;

                    if (item.percentage !== undefined) {
                      barWidth = (item.percentage / maxValue) * 100;
                      displayValue = `${item.percentage}%`;
                    } else if (item.multiplier !== undefined) {
                      barWidth = ((item.multiplier * 10) / maxValue) * 100;
                      displayValue = `${item.multiplier}x`;
                    }

                    return (
                      <div
                        key={index}
                        className={styles.revenueRow}
                        role="group"
                        aria-label={`${item.metric}: ${displayValue}`}
                        onMouseEnter={() => setHoveredRevenueIndex(index)}
                        onMouseLeave={() => setHoveredRevenueIndex(null)}
                      >
                        <div
                          className={`${styles.revenueBarContainer} ${
                            !isDarkMode ? styles.revenueBarContainerLight : ""
                          }`}
                        >
                          <div
                            className={styles.revenueBar}
                            style={{
                              backgroundColor: item.color,
                              width: `${Math.min(barWidth, 100)}%`,
                              animationDelay: `${index * 0.1}s`,
                            }}
                            aria-hidden="true"
                          />
                        </div>
                        <span
                          className={`${styles.revenuePercentage} ${
                            !isDarkMode ? styles.revenuePercentageLight : ""
                          }`}
                        >
                          {displayValue}
                        </span>
                        
                        {/* Revenue Tooltip */}
                        {hoveredRevenueIndex === index && (
                          <div className={`${styles.revenueTooltip} ${!isDarkMode ? styles.revenueTooltipLight : ''}`}>
                            <div className={styles.revenueTooltipContent}>
                              {item.metric}
                            </div>
                            <div className={styles.revenueTooltipArrow}></div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div
                  className={`${styles.revenueLegend} ${
                    !isDarkMode ? styles.revenueLegendLight : ""
                  } ${isMobile ? styles.mobile : styles.desktop}`}
                  role="list"
                  aria-label="Revenue impact metrics legend"
                >
                  {revenueImpactData.map((item, index) => (
                    <div
                      key={index}
                      className={styles.revenueLegendItem}
                      role="listitem"
                    >
                      <div
                        className={styles.revenueLegendColor}
                        style={{
                          backgroundColor: item.color,
                        }}
                        aria-hidden="true"
                      />
                      <span
                        className={`${styles.revenueLegendText} ${
                          !isDarkMode ? styles.revenueLegendTextLight : ""
                        }`}
                      >
                        {item.metric}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Hidden summary for screen readers */}
                <div
                  className={commonStyles.srOnly}
                  role="region"
                  aria-label="Chart data summary"
                >
                  <h4>Revenue Impact Summary</h4>
                  <ul>
                    {revenueImpactData.map((item, index) => (
                      <li key={index}>
                        {item.metric}:{" "}
                        {item.percentage
                          ? `${item.percentage}%`
                          : `${item.multiplier}x`}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Emotions Chart */}
            <div
              className={`${commonStyles.chartCard} ${
                !isDarkMode ? commonStyles.lightMode : ""
              } ${styles.emotionsChartCard}`}
              onMouseEnter={() => setActiveChart("emotions")}
              onMouseLeave={() => setActiveChart(null)}
              role="group"
              aria-label="Emotions drive purchasing decisions gauge chart"
            >
              <div className={commonStyles.chartHeader}>
                <h3
                  id="emotions-title"
                  className={`${commonStyles.chartTitle} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  } ${commonStyles.chartTitleViolet} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  EMOTIONS DRIVE
                </h3>
                <p
                  id="emotions-desc"
                  className={`${commonStyles.chartSubtitle} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  People make purchasing decisions based on emotions, then
                  justify with logic.
                </p>
              </div>

              <span className={commonStyles.srOnly}>
                Gauge charts showing emotional factors in purchasing:{" "}
                {emotionDataDescription}
              </span>

              <div className={styles.emotionsChartContainer}>
                <div
                  className={styles.gaugeChartsWrapper}
                  role="group"
                  aria-label="Emotional purchase factors"
                >
                  {emotionPurchaseData.map((item, index) => {
                    const percentage = item.percentage;
                    const radius = 40;
                    const strokeWidth = 8;
                    const normalizedRadius = radius - strokeWidth / 2;
                    const circumference = normalizedRadius * 2 * Math.PI;
                    const strokeDashoffset =
                      circumference - (percentage / 100) * circumference;

                    return (
                      <div
                        key={index}
                        className={styles.gaugeChartItem}
                        role="group"
                        aria-label={`${item.emotion}: ${percentage} percent`}
                      >
                        <div
                          className={`${styles.gaugeContainer} ${
                            !isDarkMode ? styles.gaugeContainerLight : ""
                          }`}
                        >
                          <svg
                            height={radius * 2}
                            width={radius * 2}
                            className={styles.gaugeSvg}
                            role="img"
                            aria-label={`${item.emotion}: ${percentage} percent`}
                          >
                            <style>
                              {`
                                @keyframes gauge-fill-${index} {
                                  from {
                                    stroke-dashoffset: ${circumference};
                                  }
                                  to {
                                    stroke-dashoffset: ${strokeDashoffset};
                                  }
                                }
                              `}
                            </style>
                            {/* Background circle */}
                            <circle
                              cx={radius}
                              cy={radius}
                              r={normalizedRadius}
                              fill="none"
                              stroke={
                                isDarkMode
                                  ? "rgba(71, 85, 105, 0.3)"
                                  : "rgba(226, 232, 240, 0.5)"
                              }
                              strokeWidth={strokeWidth}
                            />
                            {/* Progress circle */}
                            <circle
                              cx={radius}
                              cy={radius}
                              r={normalizedRadius}
                              fill="none"
                              stroke={item.fill}
                              strokeWidth={strokeWidth}
                              strokeLinecap="round"
                              strokeDasharray={`${circumference} ${circumference}`}
                              strokeDashoffset={strokeDashoffset}
                              style={{
                                transform: "rotate(-90deg)",
                                transformOrigin: `${radius}px ${radius}px`,
                                filter: `drop-shadow(0 0 6px ${item.fill}50)`,
                                animation: `gauge-fill-${index} 1.5s ease-out`,
                                animationDelay: `${index * 0.1}s`,
                                animationFillMode: "both",
                              }}
                            />
                            {/* Center text */}
                            <text
                              x="50%"
                              y="50%"
                              textAnchor="middle"
                              dominantBaseline="middle"
                              className={styles.gaugePercentage}
                              fill={item.fill}
                            >
                              {percentage}%
                            </text>
                          </svg>
                        </div>
                        <div className={styles.gaugeLabel}>
                          <span
                            className={`${styles.gaugeLabelText} ${
                              !isDarkMode ? styles.gaugeLabelTextLight : ""
                            }`}
                          >
                            {item.emotion}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Hidden summary for screen readers */}
                <div
                  className={commonStyles.srOnly}
                  role="region"
                  aria-label="Chart data summary"
                >
                  <h4>Emotional Purchase Factors Summary</h4>
                  <ul>
                    {emotionPurchaseData.map((item, index) => (
                      <li key={index}>
                        {item.emotion}: {item.percentage}%
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Key Statistics */}
          <section
            className={commonStyles.statsSection}
            aria-labelledby="stats-heading"
          >
            <h2
              id="stats-heading"
              className={`${commonStyles.statsTitle} ${
                !isDarkMode ? commonStyles.lightMode : ""
              }`}
            >
              Key Statistics
            </h2>
            <div
              className={`${commonStyles.statsGrid} ${
                isMobile ? commonStyles.statsGridMobile : ""
              }`}
              role="group"
              aria-label="Key branding statistics"
            >
              {statsData.map((stat, index) => (
                <div
                  key={index}
                  className={`${commonStyles.statCard} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                  role="group"
                  aria-labelledby={`stat-value-${index} stat-text-${index}`}
                >
                  <div
                    id={`stat-value-${index}`}
                    className={`${commonStyles.statNumber} ${
                      commonStyles[`statNumber${stat.color}`]
                    } ${!isDarkMode ? commonStyles.lightMode : ""}`}
                  >
                    {stat.number}
                  </div>
                  <p
                    id={`stat-text-${index}`}
                    className={`${commonStyles.statText} ${
                      !isDarkMode ? commonStyles.lightMode : ""
                    }`}
                  >
                    {stat.text}
                  </p>
                  <span
                    className={`${commonStyles.statFootnote} ${
                      !isDarkMode ? commonStyles.lightMode : ""
                    }`}
                    aria-label={`See footnote ${stat.footnote} in data sources section`}
                  >
                    *{stat.footnote}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Data Sources & References Section */}
          <section
            ref={dataSourcesSectionRef}
            className={`${commonStyles.dataSourcesSection} ${styles.dataSourcesSection}`}
            aria-labelledby="sources-heading-title"
            tabIndex={-1}
            id="data-sources-section"
          >
            {/* WCAG FIXES: Skip to footer link - only visible on focus */}
            <a
              ref={skipToFooterRef}
              href="#footer-section"
              className={styles.skipContent}
              onClick={handleSkipToFooter}
              id="branding-data-sources-skip-link"
              onFocus={(e) => {
                // Only apply glow if not initial load
                if (!isInitialLoad.current) {
                  // Trigger the glow effect on the toggle button when skip link receives focus
                  const dataSourcesToggle =
                    (document as any).getElementById("sources-heading");
                  if (
                    dataSourcesToggle &&
                    !(dataSourcesToggle as any).classList.contains(styles.maintainGlow)
                  ) {
                    (dataSourcesToggle as any).classList.add(styles.maintainGlow);
                    // Remove glow after a delay
                    setTimeout(() => {
                      if (dataSourcesToggle) {
                        (dataSourcesToggle as any).classList.remove(styles.maintainGlow);
                      }
                    }, 3500);
                  }
                }
              }}
            >
              Skip to footer
            </a>

            <h2 id="sources-heading-title" className={commonStyles.srOnly}>
              Data Sources and References
            </h2>
            <div className={commonStyles.dataSourcesWrapper}>
              <button
                id="sources-heading"
                onClick={() => setIsSourcesExpanded(!isSourcesExpanded)}
                className={`${commonStyles.dataSourcesToggle} ${
                  styles.dataSourcesToggle
                } ${!isDarkMode ? commonStyles.lightMode : ""} ${
                  isSourcesExpanded
                    ? commonStyles.dataSourcesToggleExpanded
                    : ""
                }`}
                aria-expanded={isSourcesExpanded}
                aria-controls="sources-content"
                aria-label={`${
                  isSourcesExpanded ? "Hide" : "Show"
                } data sources and references`}
                onFocus={(e) => {
                  // Only apply glow if not initial load
                  if (!isInitialLoad.current) {
                    // Apply glow effect
                    (e.target as any).classList.add(styles.maintainGlow);
                    // Remove after delay
                    setTimeout(() => {
                      (e.target as any).classList.remove(styles.maintainGlow);
                      // Focus skip link
                      if (skipToFooterRef.current) {
                        (skipToFooterRef.current as any).focus();
                      }
                    }, 3000);
                  }
                }}
              >
                * Data Sources & References
                <span
                  className={`${commonStyles.dataSourcesArrow} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  } ${
                    isSourcesExpanded
                      ? commonStyles.dataSourcesArrowExpanded
                      : ""
                  }`}
                  aria-hidden="true"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 18l6-6-6-6" />
                  </svg>
                </span>
              </button>

              <div
                id="sources-content"
                className={`${commonStyles.dataSourcesContent} ${
                  !isDarkMode ? commonStyles.lightMode : ""
                } ${
                  isSourcesExpanded
                    ? commonStyles.dataSourcesContentExpanded
                    : ""
                } ${
                  isMobile
                    ? commonStyles.dataSourcesContentMobile
                    : commonStyles.dataSourcesContentDesktop
                }`}
                aria-hidden={!isSourcesExpanded}
              >
                <div>
                  <h3>Charts</h3>
                  <p>
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      Brand Consistency Impact (Bar Chart):{" "}
                    </strong>
                    Lucidpress State of Brand Consistency Report (2019 and 2021)
                    - Multiple industry surveys 2023-2024 - Brand consistency
                    research studies (various)
                  </p>

                  <p>
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      Revenue Impact Metrics (Bar Chart):{" "}
                    </strong>
                    Forbes Business Intelligence Report 2024 - Harvard Business
                    Review Brand Studies - Millward Brown Research 2023 -
                    Linearity Brand Storytelling Report 2024 - Business Insider
                    Market Analysis 2022
                  </p>

                  <p>
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      Emotions Drive (Lollipop Chart):{" "}
                    </strong>
                    PowerReviews Survey 2023-Multiple consumer studies 2024- PwC
                    Voice of Consumer 2024-PwC Voice of Consumer 2024-WinSavvy
                    Emotional Marketing Statistics 2024.
                  </p>
                </div>

                <div>
                  <h3>Key Statistics:</h3>
                  <p>
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *1:{" "}
                    </strong>{" "}
                    Straits Research
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *2:{" "}
                    </strong>{" "}
                    Lindgaard et al. (2006) &ldquo;Attention web designers: You have 50 milliseconds to make a good first impression!&rdquo;
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *3:{" "}
                    </strong>{" "}
                    Demand Metric &amp; Lucidpress Study (2016)
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *4:{" "}
                    </strong>{" "}
                    Demand Metric &amp; Lucidpress study&rdquo;
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *5:{" "}
                    </strong>{" "}
                    Stanford Web Credibility Research (2002)
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *6:{" "}
                    </strong>{" "}
                    Motista studies
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *7:{" "}
                    </strong>{" "}
                    Springer Link research study
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *8:{" "}
                    </strong>{" "}
                    University of Rochester research
                    <br />
                  </p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default FunFactsBranding;