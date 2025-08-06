import React, { useState, useEffect, useRef } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  ComposedChart,
  Line,
  Legend,
  Tooltip,
} from "recharts";
import { useDarkMode } from "../../Hooks/useDarkMode";

declare var document: Document;
declare var window: Window;

// Import both common and component-specific styles
import commonStyles from "../CommonFunFacts.module.css";
import styles from "./FunFactsAccessibility.module.css";

const FunFactsAccessibility = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [activeChart, setActiveChart] = useState<string | null>(null);
  const [isSourcesExpanded, setIsSourcesExpanded] = useState(false);
  const isDarkMode = useDarkMode();
  const skipToFooterRef = useRef<HTMLAnchorElement>(null);
  const dataSourcesSectionRef = useRef(null);
  const dataSourcesToggleRef = useRef(null);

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

    const handleKeyDown = (e: any) => {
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

  // Handle skip to footer - matching FunFactsBranding style
  const handleSkipToFooter = (e: any) => {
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

  // Data for visualizations
  const disabilityData = [
    { type: "Visual", percentage: 27.5, population: "2.2B", color: "#3B82F6" },
    { type: "Hearing", percentage: 5.8, population: "466M", color: "#10B981" },
    { type: "Motor", percentage: 13.7, population: "1.1B", color: "#F59E0B" },
    {
      type: "Cognitive",
      percentage: 6.8,
      population: "545M",
      color: "#EF4444",
    },
  ];

  const webAccessibilityData = [
    { year: "2019", percentage: 2.2 },
    { year: "2020", percentage: 1.9 },
    { year: "2021", percentage: 2.6 },
    { year: "2022", percentage: 3.2 },
    { year: "2023", percentage: 3.7 },
    { year: "2024", percentage: 4.1 },
    { year: "2025", percentage: 5.2 },
  ];

  const deviceUsageData = [
    { device: "JAWS", users: 41, color: "#8B5CF6" },
    { device: "NVDA", users: 38, color: "#06B6D4" },
    { device: "VoiceOver", users: 12, color: "#84CC16" },
    { device: "Dragon", users: 6, color: "#F97316" },
    { device: "Other", users: 3, color: "#EC4899" },
  ];

  const keyStatistics = [
    {
      value: "2.2B",
      text: "people worldwide have vision impairment",
      color: "Blue",
      footnote: "1",
    },
    {
      value: "80%",
      text: "of disabilities are not visible to others",
      color: "Green",
      footnote: "2",
    },
    {
      value: "71.6%",
      text: "of screen reader users navigate by headings",
      color: "Amber",
      footnote: "3",
    },
    {
      value: "85%",
      text: "of Facebook videos watched without sound",
      color: "Violet",
      footnote: "4",
    },
    {
      value: "95-97%",
      text: "of homepages have WCAG 2 failures",
      color: "Indigo",
      footnote: "5",
    },
    {
      value: "4055",
      text: "ADA web accessibility lawsuits filed in 2023",
      color: "Red",
      footnote: "6",
    },
    {
      value: "26%",
      text: "of US adults have some type of disability",
      color: "Cyan",
      footnote: "7",
    },
    {
      value: "40%",
      text: "of Netflix members globally use subtitles",
      color: "Blue",
      footnote: "8",
    },
  ];

  // Chart axis and label colors based on mode
  const axisColor = isDarkMode ? "#E2E8F0" : "#64748b";
  const tickColor = isDarkMode ? "#E2E8F0" : "#334155";
  const labelColor = isDarkMode ? "#E2E8F0" : "#64748b";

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

  const tooltipSmallStyle = {
    backgroundColor: isDarkMode
      ? "rgba(15, 23, 42, 0.95)"
      : "rgba(255, 255, 255, 0.95)",
    border: isDarkMode
      ? "1px solid rgba(148, 163, 184, 0.2)"
      : "1px solid rgba(226, 232, 240, 0.8)",
    borderRadius: "8px",
    padding: "8px 12px",
    boxShadow: isDarkMode
      ? "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)"
      : "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
    backdropFilter: "blur(8px)",
  };

  // Custom Tooltip Components
  const CustomTooltip = ({ active, payload, label }: {active?: boolean, payload?: any[], label?: string}) => {
    if (active && payload && payload.length) {
      return (
        <div style={tooltipStyle}>
          <p
            className={`${commonStyles.tooltipLabel} ${
              !isDarkMode ? commonStyles.lightMode : ""
            }`}
          >
            {label}
          </p>
          {payload.map((entry: any, index: number) => (
            <p
              key={index}
              className={`${commonStyles.tooltipEntry} ${
                !isDarkMode ? commonStyles.lightMode : ""
              }`}
            >
              {entry.name}:{" "}
              <span
                className={`${commonStyles.tooltipValue} ${
                  !isDarkMode ? commonStyles.lightMode : ""
                }`}
              >
                {entry.value}
                {entry.name.includes("%") ? "%" : ""}
              </span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const SimpleTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div style={tooltipStyle}>
          <p
            className={`${commonStyles.tooltipText} ${
              !isDarkMode ? commonStyles.lightMode : ""
            }`}
          >
            {label}:{" "}
            <span
              className={`${commonStyles.tooltipValue} ${
                !isDarkMode ? commonStyles.lightMode : ""
              }`}
            >
              {payload[0].value}%
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const PercentageOnlyTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div style={tooltipSmallStyle}>
          <p
            className={`${commonStyles.tooltipText} ${
              !isDarkMode ? commonStyles.lightMode : ""
            }`}
          >
            {payload[0].value}%
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div
      className={`${commonStyles.container} ${
        isDarkMode ? commonStyles.darkMode : ""
      }`}
    >
      <div
        className={`${commonStyles.pageContainer} ${
          isMobile ? commonStyles.pageContainerMobile : ""
        }`}
      >
        <div className={commonStyles.pageHeader}>
          <h1
            className={`${commonStyles.pageTitle} ${
              !isDarkMode ? commonStyles.lightMode : ""
            }`}
          >
            Accessibility Fun Facts
          </h1>
          <p
            className={`${commonStyles.pageSubtitle} ${
              !isDarkMode ? commonStyles.lightMode : ""
            }`}
          ></p>
        </div>

        {/* Charts Section */}
        <div
          className={`${commonStyles.chartsGrid} ${
            isMobile ? commonStyles.chartsGridMobile : ""
          }`}
        >
          {/* Global Disability Statistics */}
          <div
            className={`${commonStyles.chartCard} ${
              !isDarkMode ? commonStyles.lightMode : ""
            } ${
              activeChart === "disability" ? commonStyles.chartCardHover : ""
            }`}
            onMouseEnter={() => setActiveChart("disability")}
            onMouseLeave={() => setActiveChart(null)}
            role="group"
            aria-label="Global disability statistics bar chart showing percentage of population with different types of disabilities"
          >
            <div className={commonStyles.chartHeader}>
              <h2
                className={`${commonStyles.chartTitle} ${
                  !isDarkMode ? commonStyles.lightMode : ""
                }`}
              >
                GLOBAL DISABILITY STATISTICS
              </h2>
            </div>
            <span className={commonStyles.srOnly}>
              Bar chart showing: Visual disabilities affect 27.5% (2.2 billion
              people), Motor disabilities 13.7% (1.1 billion), Cognitive
              disabilities 6.8% (545 million), and Hearing disabilities 5.8%
              (466 million) of the global population.
            </span>
            <div className={commonStyles.chartContainer}>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart
                  data={disabilityData}
                  margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  role="img"
                  aria-label="Bar chart of global disability statistics"
                >
                  <defs>
                    <filter id="darken">
                      <feColorMatrix
                        type="matrix"
                        values="0.7 0 0 0 0
                              0 0.7 0 0 0
                              0 0 0.7 0 0
                              0 0 0 1 0"
                      />
                    </filter>
                  </defs>
                  <XAxis
                    dataKey="type"
                    fontSize={12}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickColor }}
                  />
                  <YAxis
                    fontSize={12}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickColor }}
                    domain={[0, 30]}
                    ticks={[0, 10, 20, 30]}
                    interval={0}
                    width={50}
                    label={{
                      value: "Population Percentage %",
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
                  <Bar
                    dataKey="percentage"
                    fill="#3b82f6"
                    radius={[4, 4, 0, 0]}
                    name="Percentage"
                    maxBarSize={40}
                    background={
                      isDarkMode
                        ? {
                            fill: "#1a1f3a",
                          }
                        : false
                    }
                  >
                    {disabilityData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                      />
                    ))}
                  </Bar>
                  <Tooltip content={<PercentageOnlyTooltip />} cursor={false} />
                </BarChart>
              </ResponsiveContainer>
              {/* Hidden summary for screen readers */}
              <div
                className={commonStyles.srOnly}
                role="region"
                aria-label="Chart data summary"
              >
                <h3>Disability Statistics Summary</h3>
                <ul>
                  {disabilityData.map((item, index) => (
                    <li key={index}>
                      {item.type} disabilities: {item.percentage}% of global
                      population ({item.population} people)
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Web Accessibility Adoption */}
          <div
            className={`${commonStyles.chartCard} ${
              !isDarkMode ? commonStyles.lightMode : ""
            } ${
              activeChart === "accessibility" ? commonStyles.chartCardHover : ""
            }`}
            onMouseEnter={() => setActiveChart("accessibility")}
            onMouseLeave={() => setActiveChart(null)}
            role="group"
            aria-label="Web accessibility adoption trend chart showing increasing percentage of compliant websites from 2019 to 2025"
          >
            <div className={commonStyles.chartHeader}>
              <h2
                className={`${commonStyles.chartTitle} ${
                  commonStyles.chartTitleGreen
                } ${!isDarkMode ? commonStyles.lightMode : ""}`}
              >
                WEB ACCESSIBILITY ADOPTION
              </h2>
            </div>
            <span className={commonStyles.srOnly}>
              Area and line chart showing web accessibility adoption increasing
              from 2.2% in 2019 to 5.2% in 2025, with steady growth each year.
            </span>
            <div className={commonStyles.chartContainer}>
              <ResponsiveContainer
                width="100%"
                height={280}
              >
                <ComposedChart
                  data={webAccessibilityData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  role="img"
                  aria-label="Line chart of web accessibility adoption over time"
                >
                  <defs>
                    <linearGradient
                      id="accessibilityGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                      <stop
                        offset="95%"
                        stopColor="#10b981"
                        stopOpacity={0.1}
                      />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="year"
                    fontSize={12}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickColor }}
                  />
                  <YAxis
                    fontSize={12}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: tickColor }}
                    width={50}
                    label={{
                      value: "Websites Percentage %",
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
                  <Area
                    type="monotone"
                    dataKey="percentage"
                    stroke="none"
                    fill="url(#accessibilityGradient)"
                    isAnimationActive={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="percentage"
                    stroke="#10b981"
                    strokeWidth={3}
                    name="Compliance"
                    dot={{
                      fill: isDarkMode ? "beige" : "#10b981",
                      strokeWidth: 2,
                      r: 4,
                    }}
                    activeDot={{
                      r: 6,
                      fill: "#10b981",
                      stroke: isDarkMode ? "beige" : "#ffffff",
                      strokeWidth: 2,
                    }}
                  />
                  <Tooltip content={<SimpleTooltip />} cursor={false} />
                </ComposedChart>
              </ResponsiveContainer>
              {/* Hidden summary for screen readers */}
              <div
                className={commonStyles.srOnly}
                role="region"
                aria-label="Chart data summary"
              >
                <h3>Web Accessibility Adoption Trend Summary</h3>
                <ul>
                  {webAccessibilityData.map((item, index) => (
                    <li key={index}>
                      {item.year}: {item.percentage}% of websites are accessible
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Screen Reader Software Usage */}
          <div
            className={`${commonStyles.chartCard} ${
              !isDarkMode ? commonStyles.lightMode : ""
            } ${
              activeChart === "screenreader" ? commonStyles.chartCardHover : ""
            }`}
            onMouseEnter={() => setActiveChart("screenreader")}
            onMouseLeave={() => setActiveChart(null)}
            role="group"
            aria-label="Screen reader software usage pie chart showing market share of different screen readers"
          >
            <div className={commonStyles.chartHeader}>
              <h2
                className={`${commonStyles.chartTitle} ${
                  commonStyles.chartTitleViolet
                } ${!isDarkMode ? commonStyles.lightMode : ""}`}
              >
                SCREEN READER SOFTWARE USAGE
              </h2>
            </div>
            <span className={commonStyles.srOnly}>
              Pie chart showing screen reader market share: JAWS 41%, NVDA 38%,
              VoiceOver 12%, Dragon 6%, and Other 3%.
            </span>
            <div className={commonStyles.chartContainer}>
              <ResponsiveContainer width="100%" height={280}>
                <PieChart
                  role="img"
                  aria-label="Pie chart of screen reader software usage"
                >
                  <Pie
                    data={deviceUsageData}
                    cx="50%"
                    cy="45%"
                    innerRadius={50}
                    outerRadius={80}
                    dataKey="users"
                    fontSize={8}
                    stroke={isDarkMode ? "#0f172a" : "#ffffff"}
                    strokeWidth={2}
                    label={({ users }) => `${users}%`}
                    labelLine={false}
                    style={{ fontSize: "14px", fontWeight: "bold" }}
                  >
                    {deviceUsageData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) => {
                      if (active && payload && payload[0]) {
                        return (
                          <div style={tooltipStyle}>
                            <p
                              className={`${commonStyles.tooltipText} ${
                                !isDarkMode ? commonStyles.lightMode : ""
                              }`}
                            >
                              {payload[0].payload.device}:{" "}
                              <span
                                className={`${commonStyles.tooltipValue} ${
                                  !isDarkMode ? commonStyles.lightMode : ""
                                }`}
                              >
                                {payload[0].value}%
                              </span>
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend
                    wrapperStyle={{
                      fontSize: "12px",
                      color: isDarkMode ? "#ffffff" : "#1e293b",
                      paddingTop: "8px",
                    }}
                    formatter={(value, entry: any) => (
                      <span
                        style={{ color: isDarkMode ? "#ffffff" : "#1e293b" }}
                      >
                        {entry.payload?.device || value}
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
              {/* Hidden summary for screen readers */}
              <div
                className={commonStyles.srOnly}
                role="region"
                aria-label="Chart data summary"
              >
                <h3>Screen Reader Usage Summary</h3>
                <ul>
                  {deviceUsageData.map((item, index) => (
                    <li key={index}>
                      {item.device}: {item.users}% market share
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Key Statistics */}
        <div className={commonStyles.statsSection}>
          <h2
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
            aria-label="Key accessibility statistics"
          >
            {keyStatistics.map((stat, index) => (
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
                  {stat.value}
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
        </div>
      </div>
      {/* Data Sources Section */}
      <section
        ref={dataSourcesSectionRef}
        className={`${commonStyles.dataSourcesSection} ${styles.dataSourcesSection}`}
        aria-labelledby="sources-heading"
        tabIndex={-1}
        id="data-sources-section"
      >
        {/* Skip to Footer Link */}
        <a
          ref={skipToFooterRef}
          href="#footer-section"
          className={styles.skipContent}
          onClick={handleSkipToFooter}
          id="accessibility-data-sources-skip-link"
        >
          Skip to footer
        </a>

        <div className={commonStyles.dataSourcesWrapper}>
          <button
            ref={dataSourcesToggleRef}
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
              isSourcesExpanded ? commonStyles.dataSourcesToggleExpanded : ""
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
                isSourcesExpanded ? commonStyles.dataSourcesArrowExpanded : ""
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
              isSourcesExpanded ? commonStyles.dataSourcesContentExpanded : ""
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
                  Global Disability Statistics (Bar Chart):{" "}
                </strong>
                World Health Organization (WHO):Estimates based on global
                prevalence patterns and extrapolated from WHO reports and allied
                sources. Disabilities may overlap, and percentages are not
                mutually exclusive
              </p>
              <p>
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  Web Accessibility Adoption (Area Chart):{" "}
                </strong>
                WebAIM&apos;s official reports (2019-2024)
              </p>
              <p>
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  Screen Reader Software Usage (Pie Chart):{" "}
                </strong>
                WebAIM Screen Reader User Survey #9 (2021)
              </p>
            </div>

            <div>
              <h3>Key Statistics Sources:</h3>
              <p>
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  *1:{" "}
                </strong>{" "}
                World Health Organization (WHO)
                <br />
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  *2:{" "}
                </strong>{" "}
                UK Government Survey (2020-2021)
                <br />
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  *3:{" "}
                </strong>{" "}
                WebAIM
                <br />
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  *4:{" "}
                </strong>{" "}
                Digiday Industry Report
                <br />
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  *5:{" "}
                </strong>{" "}
                WebAIM
                <br />
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  *6:{" "}
                </strong>{" "}
                EcomBack&apos;s reports
                <br />
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  *7:{" "}
                </strong>{" "}
                Centers for Disease Control and Prevention (CDC)
                <br />
                <strong
                  className={`${commonStyles.footenotebold} ${
                    !isDarkMode ? commonStyles.lightMode : ""
                  }`}
                >
                  *8:{" "}
                </strong>{" "}
                Netflix&apos;s official statement
                <br />
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FunFactsAccessibility;