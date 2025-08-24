import React, { useEffect, useState, useRef, useMemo } from "react";
import styles from "./AnimatedRings.module.css";
import { useDarkMode } from "../../../Hooks/useDarkMode";

declare const IntersectionObserver: any;

const AnimatedRings = React.memo(() => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDarkMode = useDarkMode();

  const skills = useMemo(
    () => [
      { name: "Adobe CS", percentage: 90, color: "#7897ffff" },
      { name: "Figma", percentage: 85, color: "#c558ffff" },
      { name: "HTML", percentage: 85, color: "#ff6fd1ff" },
      { name: "CSS", percentage: 85, color: "#ffd165ff" },
      { name: "Accessibility", percentage: 75, color: "#77e6b4ff" },
      { name: "React", percentage: 40, color: "#a0eaffff" },
    ],
    []
  );

  useEffect(() => {
    if (!IntersectionObserver) return;

    const currentElement = containerRef.current; // Store ref value in variable

    const observer = new IntersectionObserver(
      ([entry]: any[]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (currentElement) {
      observer.observe(currentElement);
    }

    return () => {
      if (currentElement) {
        observer.unobserve(currentElement);
      }
    };
  }, [isVisible]);

  // SVG dimensions - memoized to prevent recalculation
  const { size, center, maxRadius, ringThickness, ringGap } = useMemo(
    () => ({
      size: 300,
      center: 300 / 2,
      maxRadius: 140,
      ringThickness: 10,
      ringGap: 10,
    }),
    []
  );

  return (
    // CRITICAL WCAG FIX: Added semantic section with proper landmark
    <section
      className={styles.container}
      ref={containerRef}
      aria-labelledby="skills-heading"
    >
      {/* CRITICAL WCAG FIX: Added proper heading hierarchy with id for landmark */}
      <h2
        id="skills-heading"
        className={`${styles.title} ${isDarkMode ? styles.titleDark : ""}`}
      >
        Skills & Expertise
      </h2>

      <div className={styles.ringsWrapper}>
        {/* CRITICAL WCAG FIX: Added comprehensive accessibility attributes to SVG */}
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          className={styles.svg}
          role="img"
          aria-labelledby="chart-title"
          aria-describedby="chart-description"
        >
          {/* CRITICAL WCAG FIX: Added title and description for screen readers */}
          <title id="chart-title">Skills proficiency chart</title>
          <desc id="chart-description">
            A circular chart showing skill proficiency levels: Adobe CS 90%,
            Figma 85%, HTML 85%, CSS 85%, Accessibility 75%, React 40%
          </desc>

          {skills.map((skill, index) => {
            const radius = maxRadius - index * (ringThickness + ringGap);
            const circumference = 2 * Math.PI * radius;
            const strokeDashoffset =
              circumference - (skill.percentage / 100) * circumference;

            return (
              <g
                key={skill.name}
                role="img"
                aria-label={`${skill.name}: ${skill.percentage}% proficiency`}
              >
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke={skill.color}
                  strokeWidth={ringThickness}
                  strokeDasharray={circumference}
                  strokeDashoffset={
                    isVisible ? strokeDashoffset : circumference
                  }
                  strokeLinecap="round"
                  className={`${styles.progressRing} ${styles[`ring${index}`]}`}
                  style={{
                    transform: "rotate(-90deg)",
                    transformOrigin: "center",
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {/* CRITICAL WCAG FIX: Added proper list semantics and aria-live for dynamic content */}
      <div
        className={styles.legend}
        role="list"
        aria-live="polite"
        aria-label="Skills legend"
      >
        {skills.map((skill, index) => (
          <div
            key={skill.name}
            className={`${styles.legendItem} ${
              isVisible ? styles.visible : ""
            } ${styles[`item${index}`]} ${
              isDarkMode ? styles.legendItemDark : ""
            }`}
            role="listitem"
            aria-label={`${skill.name}: ${skill.percentage}% proficiency`}
          >
            <div
              className={styles.colorBox}
              style={{ backgroundColor: skill.color }}
              /* CRITICAL WCAG FIX: Added aria-hidden since color is decorative */
              aria-hidden="true"
            />
            <span
              className={`${styles.skillName} ${
                isDarkMode ? styles.skillNameDark : ""
              }`}
            >
              {skill.name}
            </span>
            <span
              className={`${styles.percentage} ${
                isDarkMode ? styles.percentageDark : ""
              }`}
            >
              {skill.percentage}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
});

AnimatedRings.displayName = "AnimatedRings";

export default AnimatedRings;
