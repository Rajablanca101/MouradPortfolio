import React, { useState, useEffect, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  Cell,
  PieChart,
  Pie,
} from "recharts";
import { useDarkMode } from "../../Hooks/useDarkMode";

declare var document: Document;
declare var window: Window;

// Import both common and component-specific styles
import commonStyles from "../CommonFunFacts.module.css";
import styles from "./FunFactsDesign.module.css";

const FunFactsDesign = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeChart, setActiveChart] = useState<string | null>(null);
  const [isSourcesExpanded, setIsSourcesExpanded] = useState(false);
  const isDarkMode = useDarkMode();
  const pieChartRef = useRef<HTMLDivElement>(null);
  const skipToFooterRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    (window as any).addEventListener("resize", checkMobile);

    return () => {
      window.removeEventListener("resize", checkMobile);
    };
  }, []);

  // Focus management when arriving at data sources section
  useEffect(() => {
    // Function to handle focus when arriving at data sources toggle
    const handleFocus = () => {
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
      dataSourcesToggle.addEventListener("focus", handleFocus);
    }

    return () => {
      if (dataSourcesToggle) {
        dataSourcesToggle.removeEventListener("focus", handleFocus);
      }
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
            if (firstLink && 'focus' in firstLink) {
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
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Remove focusability from pie chart after render
  useEffect(() => {
    if (pieChartRef.current) {
      const svg = pieChartRef.current.querySelector("svg");
      if (svg) {
        svg.setAttribute("focusable", "false");
        svg.setAttribute("tabindex", "-1");
        svg.removeAttribute("role");

        // Remove from all child elements
        const allElements = svg.querySelectorAll("*");
        allElements.forEach((el) => {
          if (el instanceof Element) {
            el.setAttribute("tabindex", "-1");
            el.removeAttribute("focusable");
          }
        });
      }
    }
  }, [activeChart]); // Re-run when chart updates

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
        (footerSection as any).focus();
      }, 500); // Delay to allow smooth scroll to complete
    }
  };

  // Visual hierarchy attention data
  const hierarchyData = [
    { element: "Body Text", attention: 78, color: "#FF6B6B" },
    { element: "Headlines", attention: 24, color: "#4ECDC4" },
    { element: "Images", attention: 22, color: "#6a83ffff" },
    { element: "Subheadings", attention: 15, color: "#bfd19bff" },
    { element: "Footer", attention: 12, color: "#fba52cff" },
    { element: "Buttons", attention: 4, color: "#fd4e6eff" },
  ];

  // Typography readability data
  const typographyData = [
    { fontSize: "12px", readability: 35 },
    { fontSize: "14px", readability: 65 },
    { fontSize: "16px", readability: 85 },
    { fontSize: "18px", readability: 95 },
    { fontSize: "20px", readability: 90 },
    { fontSize: "22px", readability: 85 },
    { fontSize: "24px", readability: 78 },
  ];

  // Top brand colors data
  const topBrandColors = [
    {
      color: "Blue",
      percentage: 35,
      industry: "Finance & Tech",
      colorCode: "#3b82f6",
    },
    {
      color: "Red",
      percentage: 30,
      industry: "Food & Beverage",
      colorCode: "#ef4444",
    },
    {
      color: "Black/Gray",
      percentage: 28,
      industry: "Luxury & Fashion",
      colorCode: "#6b7280",
    },
    {
      color: "Yellow/Gold",
      percentage: 13,
      industry: "Energy & Fast Food",
      colorCode: "#f59e0b",
    },
    {
      color: "Green",
      percentage: 8,
      industry: "Healthcare & Eco",
      colorCode: "#10b981",
    },
    {
      color: "Purple",
      percentage: 5,
      industry: "Beauty & Creative",
      colorCode: "#8b5cf6",
    },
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

  const CustomTooltip = ({ active, payload, label }: {active?: boolean, payload?: any[], label?: any}) => {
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

  // Custom tooltip specifically for the Visual Hierarchy chart
  const HierarchyTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div style={tooltipStyle}>
          <p
            className={`${commonStyles.tooltipText} ${
              !isDarkMode ? commonStyles.lightMode : ""
            }`}
          >
            {payload[0].payload.element}
          </p>
        </div>
      );
    }
    return null;
  };

  // Chart axis and label colors based on mode
  const axisColor = isDarkMode ? "#94a3b8" : "#64748b";
  const tickColor = isDarkMode ? "white" : "#334155";
  const labelColor = isDarkMode ? "#94a3b8" : "#64748b";

  const statsData = [
    {
      number: "62-90%",
      color: "Blue",
      text: "of first impressions are driven by color within the first 90 seconds",
      footnote: "1",
    },
    {
      number: "35%",
      color: "Green",
      text: "increase in reading speed with optimal typeface selection",
      footnote: "2",
    },
    {
      number: "53%",
      color: "Violet",
      text: "prefer golden ratio images over 1.5 or 1.8 ratios (1.618)",
      footnote: "3",
    },
    {
      number: "3-5",
      color: "Teal",
      text: "Working memory capacity is typically 3-5 meaningful items in young adults",
      footnote: "4",
    },
    {
      number: "50-75",
      color: "Indigo",
      text: "50-75 characters optimal line length for comfortable reading",
      footnote: "5",
    },
    {
      number: "13ms",
      color: "Red",
      text: "13ms time for human brain to process visual information",
      footnote: "6",
    },
    {
      number: "60-30-10",
      color: "Cyan",
      text: "color rule for balanced and harmonious design schemes",
      footnote: "7",
    },
    {
      number: "78%",
      color: "Blue",
      text: "remember a logo's color, only 43% recall the brand name",
      footnote: "8",
    },
  ];

  // Generate accessible text descriptions for charts
  const getHierarchyDescription = () => {
    const sortedData = [...hierarchyData].sort(
      (a, b) => b.attention - a.attention
    );
    return `Visual hierarchy attention data: ${sortedData
      .map((item) => `${item.element} receives ${item.attention}% attention`)
      .join(", ")}.`;
  };

  const getTypographyDescription = () => {
    const maxReadability = Math.max(
      ...typographyData.map((item) => item.readability)
    );
    const optimalSize = typographyData.find(
      (item) => item.readability === maxReadability
    );
    return `Typography readability across font sizes from 12px to 24px. Optimal readability of ${maxReadability}% achieved at ${optimalSize?.fontSize || 'unknown size'}.`;
  };

  const getBrandColorsDescription = () => {
    return `Top brand colors by industry usage: ${topBrandColors
      .map(
        (item) =>
          `${item.color} used by ${item.percentage}% in ${item.industry}`
      )
      .join(", ")}.`;
  };

  return (
    <div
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
            Design Fun Facts
          </h1>
        </header>

        <main>
          <section aria-labelledby="charts-heading">
            <h2 id="charts-heading" className={commonStyles.srOnly}>
              Data Visualizations
            </h2>

            <div
              className={`${commonStyles.chartsGrid} ${
                isMobile ? commonStyles.chartsGridMobile : ""
              }`}
            >
              {/* Visual Hierarchy Chart */}
              <article
                className={`${commonStyles.chartCard} ${
                  !isDarkMode ? commonStyles.lightMode : ""
                }`}
                onMouseEnter={() => setActiveChart("hierarchy")}
                onMouseLeave={() => setActiveChart(null)}
                aria-label="Visual hierarchy pie chart showing attention distribution across webpage elements"
              >
                <header className={commonStyles.chartHeader}>
                  <h3
                    id="hierarchy-title"
                    className={`${commonStyles.chartTitle} ${
                      !isDarkMode ? commonStyles.lightMode : ""
                    } ${commonStyles.chartTitleBlue} ${
                      !isDarkMode ? commonStyles.lightMode : ""
                    }`}
                  >
                    VISUAL HIERARCHY
                  </h3>
                </header>
                <div className={commonStyles.chartContainer}>
                  <span className={commonStyles.srOnly}>
                    Pie chart showing attention distribution across different
                    webpage elements. {getHierarchyDescription()}
                  </span>

                  <div ref={pieChartRef} className={styles.pieChartWrapperTooltip}>
                    <ResponsiveContainer width="100%" height={320}>
                      <PieChart
                        role="img"
                        aria-label="Visual hierarchy pie chart"
                      >
                        <Pie
                          data={hierarchyData}
                          cx="50%"
                          cy="50%"
                          innerRadius={40}
                          outerRadius={80}
                          dataKey="attention"
                          nameKey="element"
                          label={({ attention }) => `${attention}%`}
                          labelLine={false}
                          fontSize={isMobile ? 11 : 14}
                          fontWeight="bold"
                          stroke={isDarkMode ? "#0f172a" : "#ffffff"}
                          strokeWidth={2}
                          isAnimationActive={false}
                          role="group"
                          aria-label="Attention percentages by element"
                        >
                          {hierarchyData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={entry.color}
                              aria-label={`${entry.element}: ${entry.attention}%`}
                            />
                          ))}
                        </Pie>
                        <Tooltip
                          content={<HierarchyTooltip />}
                          cursor={false}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div
                    className={`${styles.hierarchyLegend} ${
                      !isDarkMode ? styles.hierarchyLegendLight : ""
                    } ${isMobile ? styles.mobile : styles.desktop}`}
                    role="list"
                    aria-label="Visual hierarchy legend"
                  >
                    {hierarchyData.map((item, index) => (
                      <div
                        key={index}
                        className={styles.brandLegendItem}
                        role="listitem"
                      >
                        <div
                          className={styles.brandLegendColor}
                          style={{
                            backgroundColor: item.color,
                          }}
                          aria-hidden="true"
                        />
                        <span
                          className={`${styles.brandLegendText} ${
                            !isDarkMode ? styles.brandLegendTextLight : ""
                          }`}
                        >
                          {item.element}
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
                    <h4>Visual Hierarchy Summary</h4>
                    <ul>
                      {hierarchyData.map((item, index) => (
                        <li key={index}>
                          {item.element}: {item.attention}% of attention
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>

              {/* Typography Chart */}
              <article
                className={`${commonStyles.chartCard} ${
                  !isDarkMode ? commonStyles.lightMode : ""
                }`}
                onMouseEnter={() => setActiveChart("typography")}
                onMouseLeave={() => setActiveChart(null)}
                aria-label="Typography and readability line chart showing readability percentages across font sizes"
              >
                <header className={commonStyles.chartHeader}>
                  <h3
                    id="typography-title"
                    className={`${commonStyles.chartTitle} ${
                      !isDarkMode ? commonStyles.lightMode : ""
                    } ${commonStyles.chartTitleGreen} ${
                      !isDarkMode ? commonStyles.lightMode : ""
                    }`}
                  >
                    TYPOGRAPHY & READABILITY
                  </h3>
                </header>
                <div className={commonStyles.chartContainer}>
                  <span className={commonStyles.srOnly}>
                    Line chart showing readability percentages across different
                    font sizes from 12px to 24px. {getTypographyDescription()}
                  </span>

                  <ResponsiveContainer width="100%" height={320}>
                    <LineChart
                      data={typographyData}
                      margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                      role="img"
                      aria-label="Typography readability line chart"
                    >
                      <XAxis
                        dataKey="fontSize"
                        fontSize={11}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: tickColor }}
                      />
                      <YAxis
                        fontSize={11}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: tickColor }}
                        label={{
                          value: "Readability %",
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
                            style={{
                              color: isDarkMode ? "#ffffff" : "#1e293b",
                            }}
                          >
                            {value}
                          </span>
                        )}
                      />
                      <Line
                        type="monotone"
                        dataKey="readability"
                        stroke="#34d399"
                        strokeWidth={3}
                        dot={{ fill: "#34d399", r: 4 }}
                        name="Reading Efficiency"
                        role="group"
                        aria-label="Readability percentage line"
                      />
                    </LineChart>
                  </ResponsiveContainer>

                  {/* Hidden summary for screen readers */}
                  <div
                    className={commonStyles.srOnly}
                    role="region"
                    aria-label="Chart data summary"
                  >
                    <h4>Typography Readability Summary</h4>
                    <ul>
                      {typographyData.map((item, index) => (
                        <li key={index}>
                          {item.fontSize}: {item.readability}% readability
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>

              {/* Top Brand Colors Chart */}
              <article
                className={`${commonStyles.chartCard} ${
                  !isDarkMode ? commonStyles.lightMode : ""
                }`}
                onMouseEnter={() => setActiveChart("colors")}
                onMouseLeave={() => setActiveChart(null)}
                aria-label="Top brand colors horizontal bar chart showing color usage by industry"
              >
                <header className={commonStyles.chartHeader}>
                  <h3
                    id="colors-title"
                    className={`${commonStyles.chartTitle} ${
                      !isDarkMode ? commonStyles.lightMode : ""
                    } ${commonStyles.chartTitleViolet} ${
                      !isDarkMode ? commonStyles.lightMode : ""
                    }`}
                  >
                    TOP BRAND COLORS
                  </h3>
                </header>
                <div>
                  <span className={commonStyles.srOnly}>
                    Horizontal bar chart showing the most popular brand colors
                    by industry usage percentage. {getBrandColorsDescription()}
                  </span>

                  <div
                    className={styles.brandColorsContainer}
                    role="group"
                    aria-label="Brand color usage data"
                  >
                    {topBrandColors.map((item, index) => {
                      const maxValue = 35;
                      const barWidth = (item.percentage / maxValue) * 100;

                      return (
                        <div
                          key={index}
                          className={styles.brandColorRow}
                          role="group"
                          aria-label={`${item.color} used by ${item.percentage}% of brands in ${item.industry}`}
                        >
                          <div
                            className={`${styles.brandColorBarContainer} ${
                              !isDarkMode
                                ? styles.brandColorBarContainerLight
                                : ""
                            }`}
                          >
                            <div
                              className={styles.brandColorBar}
                              style={{
                                backgroundColor: item.colorCode,
                                width: `${Math.min(barWidth, 100)}%`,
                                animationDelay: `${index * 0.1}s`,
                              }}
                              aria-hidden="true"
                            />
                          </div>
                          <span
                            className={`${styles.brandColorPercentage} ${
                              !isDarkMode
                                ? styles.brandColorPercentageLight
                                : ""
                            }`}
                          >
                            {item.percentage}%
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  <div
                    className={`${styles.brandColorsLegend} ${
                      !isDarkMode ? styles.brandColorsLegendLight : ""
                    } ${isMobile ? styles.mobile : styles.desktop}`}
                    role="list"
                    aria-label="Brand colors legend"
                  >
                    {topBrandColors.map((item, index) => (
                      <div
                        key={index}
                        className={styles.brandLegendItem}
                        role="listitem"
                      >
                        <div
                          className={styles.brandLegendColor}
                          style={{
                            backgroundColor: item.colorCode,
                          }}
                          aria-hidden="true"
                        />
                        <span
                          className={`${styles.brandLegendText} ${
                            !isDarkMode ? styles.brandLegendTextLight : ""
                          }`}
                        >
                          {item.industry}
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
                    <h4>Brand Colors Summary</h4>
                    <ul>
                      {topBrandColors.map((item, index) => (
                        <li key={index}>
                          {item.color}: {item.percentage}% usage in{" "}
                          {item.industry}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </div>
          </section>

          {/* Key Statistics */}
          <section
            aria-labelledby="stats-heading"
            className={commonStyles.statsSection}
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
              aria-label="Key design statistics"
            >
              {statsData.map((stat, index) => (
                <article
                  key={index}
                  className={`${commonStyles.statCard} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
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
                </article>
              ))}
            </div>
          </section>

          {/* Data Sources */}
          <section
            id="data-sources-section"
            aria-labelledby="sources-heading"
            className={commonStyles.dataSourcesSection}
            tabIndex={-1}
          >
            {/* WCAG FIXES: Skip to footer link - only visible on focus */}
            <a
              ref={skipToFooterRef}
              href="#footer-section"
              className={styles.skipContent}
              onClick={handleSkipToFooter}
              id="data-sources-skip-link"
            >
              Skip to footer
            </a>

            <div className={commonStyles.dataSourcesWrapper}>
              <button
                id="sources-heading"
                onClick={() => setIsSourcesExpanded(!isSourcesExpanded)}
                onMouseDown={(e) => {
                  e.preventDefault(); // Prevent focus on mouse click
                  // Also blur if already focused
                  if ((document as any).activeElement === e.currentTarget) {
                    (e.currentTarget as any).blur();
                  }
                }}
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
                  <h3
                    className={`${styles.sourcesTitle} ${
                      !isDarkMode ? styles.sourcesTitleLight : ""
                    }`}
                  >
                    Charts
                  </h3>
                  <p>
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      Visual Hierarchy (Pie Chart):{" "}
                    </strong>
                    Poynter Institute Eye-tracking Study-Attention Insight
                    2024-Poynter Institute Eye-tracking Study-Attention Insight
                    2024-Attention Insight 2024.
                  </p>

                  <p>
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      Typography & Readability (Line Chart):{" "}
                    </strong>
                    Google Lighthouse audit criteria - Indian adults screen
                    reading study - Web Content Accessibility Guidelines (WCAG)
                    - Eye-tracking comprehension studies - Responsive design
                    guidelines - Older adults font preference research - Reading
                    psychology research on large print.
                  </p>

                  <p>
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      Top Brand Colors (Bar Chart):{" "}
                    </strong>
                    Venngage (2019): Study of world&apos;s top 100 brands -
                    DesignBuddy (2016): Analysis of top global brand logos -
                    CropInk (2025): Logo statistics compilation - FinancesOnline
                    (2025): Logo design statistics report.
                  </p>
                </div>

                <div>
                  <h3
                    className={`${styles.sourcesTitle} ${
                      !isDarkMode ? styles.sourcesTitleLight : ""
                    }`}
                  >
                    Key Statistics:
                  </h3>
                  <p>
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *1:{" "}
                    </strong>{" "}
                    Satyendra Singh (2006)
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *2:{" "}
                    </strong>{" "}
                    ACM Transactions on Computer-Human Interaction (TOCHI) in
                    March 2022.
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *3:{" "}
                    </strong>{" "}
                    De Bartolo et al. (2021), PsyCh Journal
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *4:{" "}
                    </strong>{" "}
                    Nelson Cowan (2010)
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *5:{" "}
                    </strong>{" "}
                    Dyson, M. C., & Haselgrove, M. (2001)
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *6:{" "}
                    </strong>
                    MIT Study (2014)
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *7:{" "}
                    </strong>{" "}
                    The specific proportions (60-30-10) appear to be based on
                    design tradition and practical experience rather than
                    rigorous scientific research.
                    <br />
                    <strong
                      className={`${commonStyles.footenotebold} ${
                        !isDarkMode ? commonStyles.lightMode : ""
                      }`}
                    >
                      *8:{" "}
                    </strong>{" "}
                    Reboot Online Marketing Agency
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

export default FunFactsDesign;