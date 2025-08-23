import React, { useState, useEffect } from "react";
import { useDarkMode } from "../../../../Hooks/useDarkMode";
import styles from "./DataSourcesSection.module.css";

declare var document: Document;
declare var window: Window;

const DataSourcesSection = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showSkipLink, setShowSkipLink] = useState(false);
  const isDarkMode = useDarkMode();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    handleResize();
    (window as any).addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Tab key skip link visibility management
  useEffect(() => {
    // Reset skip link visibility on page load/refresh
    setShowSkipLink(false);

    const handleKeyDown = (e: any) => {
      if (e.key === "Tab") {
        setShowSkipLink(true);
      }
    };

    const handleClick = () => {
      setShowSkipLink(false);
    };

    // Reset on page visibility change (tab switch, etc.)
    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        setShowSkipLink(false);
      }
    };

    // Reset on window focus (switching back to browser)
    const handleWindowFocus = () => {
      setShowSkipLink(false);
    };

    (document as any).addEventListener("keydown", handleKeyDown);
    (document as any).addEventListener("click", handleClick);
    (document as any).addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
    (window as any).addEventListener("focus", handleWindowFocus);

    return () => {
      (document as any).removeEventListener("keydown", handleKeyDown);
      (document as any).removeEventListener("click", handleClick);
      (document as any).removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
      window.removeEventListener("focus", handleWindowFocus);
    };
  }, []);

  // Focus management for skip link chain - ONLY for keyboard navigation
  useEffect(() => {
    // Function to handle focus when arriving at toggle button
    const handleToggleFocus = () => {
      console.log("DataSourcesSection toggle button received focus");

      const toggleButton = (document as any).querySelector(
        `.${styles.dataSourcesToggle}`
      );
      if (toggleButton && showSkipLink) {
        // Add the maintain glow class to keep the glow visible
        (toggleButton as any).classList.add(styles.maintainGlow);

        // Focus the skip link after a short delay
        setTimeout(() => {
          const skipLink = (document as any).getElementById(
            "data-sources-skip-link"
          );
          if (skipLink && showSkipLink) {
            console.log("Focusing skip to footer link");
            (skipLink as any).focus();
          }

          // Remove the glow class after the skip link is focused
          setTimeout(() => {
            if (toggleButton) {
              (toggleButton as any).classList.remove(styles.maintainGlow);
            }
          }, 2000); // Keep glow for 2 seconds after skip link is focused
        }, 1500); // Wait 1.5 seconds before moving focus to skip link
      }
    };

    // Listen for focus on the toggle button
    const toggleButton = (document as any).querySelector(
      `.${styles.dataSourcesToggle}`
    );
    if (toggleButton) {
      toggleButton.addEventListener("focus", handleToggleFocus);

      // Also check if we just arrived here
      if ((document as any).activeElement === toggleButton) {
        handleToggleFocus();
      }
    }

    return () => {
      if (toggleButton) {
        toggleButton.removeEventListener("focus", handleToggleFocus);
      }
    };
  }, [showSkipLink]);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  // Handle skip to footer - matching FunFactsDesign style (simplified)
  const handleSkipToFooter = (e: any) => {
    e.preventDefault();
    console.log("Skip to footer clicked");

    // Ensure using-keyboard class is present for skip link navigation
    (document.body as any).classList.add("using-keyboard");

    // Hide the skip link by blurring it
    (e.target as any).blur();

    const footerSection = (document as any).getElementById("footer-section");
    if (footerSection) {
      console.log("Found footer section");
      footerSection.scrollIntoView({ behavior: "smooth", block: "start" });

      // After scrolling, focus on the footer section to trigger glow
      setTimeout(() => {
        console.log("Focusing footer section");
        (footerSection as any).focus();
        // The footer's focus event listener will then move focus to the skip link
      }, 500); // Delay to allow smooth scroll to complete
    } else {
      console.log("Footer section not found");
    }
  };

  return (
    <div
      id="data-sources-section"
      className={styles.dataSourcesSection}
      tabIndex={-1}
    >
      <div className={styles.dataSourcesWrapper}>
        <button
          onClick={toggleExpanded}
          className={`${styles.dataSourcesToggle} ${
            isDarkMode
              ? styles.dataSourcesToggleDark
              : styles.dataSourcesToggleLight
          } ${isExpanded ? styles.dataSourcesToggleExpanded : ""}`}
          aria-expanded={isExpanded}
          aria-controls="data-sources-content"
          aria-describedby="data-sources-description"
        >
          * Data Sources & References
          <span
            className={`${styles.dataSourcesArrow} ${
              isDarkMode
                ? styles.dataSourcesArrowDark
                : styles.dataSourcesArrowLight
            } ${isExpanded ? styles.dataSourcesArrowExpanded : ""}`}
            aria-hidden="true"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M9 18l6-6-6-6" />
            </svg>
          </span>
        </button>

        <div id="data-sources-description" className={styles.srOnly}>
          {isExpanded ? "Click to collapse" : "Click to expand"} the data
          sources and references section
        </div>

        <div
          id="data-sources-content"
          className={`${styles.dataSourcesContent} ${
            isDarkMode
              ? styles.dataSourcesContentDark
              : styles.dataSourcesContentLight
          } ${isExpanded ? styles.dataSourcesContentExpanded : ""} ${
            isMobile
              ? styles.dataSourcesContentMobile
              : styles.dataSourcesContentDesktop
          }`}
          aria-hidden={!isExpanded}
        >
          <div>
            <h3
              className={`${styles.dataSourcesHeading} ${
                isDarkMode
                  ? styles.dataSourcesHeadingDark
                  : styles.dataSourcesHeadingLight
              }`}
            >
              Charts
            </h3>
            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                User Attention Span Distribution (Bar Chart):{" "}
              </strong>
              Microsoft: While the study exists, it&apos;s been widely debunked
              and criticized for misleading claims.
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                Device Usage Trends (Line Chart):{" "}
              </strong>
              StatCounter Global Stats-Statista-Research.com-Allconnect
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                Accessibility Issues Distribution (Pie Chart):{" "}
              </strong>
              Centers for Disease Control and Prevention (CDC)
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                Conversion Rates by Page (Bar Chart):{" "}
              </strong>
              Dynamic Yield-Statista-Unbounce
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                Task Completion Rate (Pie Chart):{" "}
              </strong>
              MeasuringU analysis of 1,189 usability tasks
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                Daily Engagement Pattern (Area Chart):{" "}
              </strong>
              Sprout Social&apos;s &quot;Best Times to Post&quot; Report
              (2024)-Hootsuite Digital 2024 Global Overview-Sensor Tower Mobile
              App Analytics-Meta Business Audience Insights (This is synthesized
              representative data. Replace with your actual platform analytics
              for production use.)
            </p>
          </div>

          <div>
            <h3
              className={`${styles.dataSourcesHeading} ${
                isDarkMode
                  ? styles.dataSourcesHeadingDark
                  : styles.dataSourcesHeadingLight
              }`}
            >
              Key Insights & UX Fan Facts
            </h3>
            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                *1:{" "}
              </strong>{" "}
              Original Box. &quot;Average Time Spent on Websites.&quot; August
              29, 2024.
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                *2:{" "}
              </strong>{" "}
              Mobiloud. &quot;What Percentage of Internet Traffic Is Mobile?&quot; Mobiloud Blog, 2024.
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                *3:{" "}
              </strong>{" "}
              Mightybytes. &quot;How Many Users with Disabilities Visit Your Website?&quot; Mightybytes Blog, 2024.
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                *5:{" "}
              </strong>{" "}
              UXCam. &quot;50+ UX Statistics To Convince Stakeholders
              2025.&quot; UXCam Blog, March 31, 2025.
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                *6:{" "}
              </strong>{" "}
              WebSiteOptimization.com. &quot;First Impressions Count in Website
              Design - visual appeal, beauty and aesthetics, halo effect,
              cognitive perception, webpage judgments of credibility.&quot;
              August 21, 2022.
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                *7:{" "}
              </strong>{" "}
              InSource Solutions. &quot;3 Click Rule vs. Usability.&quot;
              November 16, 2023.
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                (Debunked):{" "}
              </strong>{" "}
              Nielsen Norman Group. &quot;Stop Counting Clicks: The 3 Click Rule
              is Nonsense (Video).&quot; NN/g
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                *8:{" "}
              </strong>{" "}
              Hello Clicks. &quot;Improve Website Speed To Increase Your
              Conversion Rate.&quot; November 18, 2024.
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                *9:{" "}
              </strong>{" "}
              W3C Web Accessibility Initiative. &quot;Understanding Success
              Criterion 2.5.5: Target Size.&quot; WAI | W3C.
            </p>

            <p
              className={`${styles.dataSourcesParagraph} ${
                isDarkMode
                  ? styles.dataSourcesParagraphDark
                  : styles.dataSourcesParagraphLight
              }`}
            >
              <strong
                className={`${styles.footenotebold} ${
                  isDarkMode
                    ? styles.footenoteboldDark
                    : styles.footenoteboldLight
                }`}
              >
                *10:{" "}
              </strong>{" "}
              O&apos;Reilly Media. &quot;Chapter 4. Miller&apos;s Law - Laws of
              UX [Book].&quot; O&apos;Reilly.
            </p>
          </div>
        </div>
      </div>

      {/* Skip to Footer Link - hidden until Tab is pressed */}
      {showSkipLink && (
        <a
          href="#footer-section"
          className={styles.skipContent}
          onClick={handleSkipToFooter}
          onFocus={(e) => console.log("Skip link focused")}
          id="data-sources-skip-link"
        >
          Skip to footer
        </a>
      )}
    </div>
  );
};

export default DataSourcesSection;
