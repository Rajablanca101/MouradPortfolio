import React, { useEffect, useState, useRef } from "react";
import styles from "./AnimatedRings.module.css";
import { useDarkMode } from "../../../Hooks/useDarkMode";

declare const IntersectionObserver: any;

const AnimatedRings = () => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDarkMode = useDarkMode();

  const skills = [
    { name: "Adobe CS", percentage: 90, color: "#4d78ff" },
    { name: "Figma", percentage: 85, color: "#be4dfb" },
    { name: "HTML", percentage: 85, color: "#fb49c4" },
    { name: "CSS", percentage: 85, color: "#fdb30a" },
    { name: "Accessibility", percentage: 75, color: "#1fd383" },
    { name: "React", percentage: 60, color: "#61DAFB" },
  ];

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

  // SVG dimensions
  const size = 300;
  const center = size / 2;
  const maxRadius = 140;
  const ringThickness = 10;
  const ringGap = 10;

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
            Figma 85%, HTML 85%, CSS 85%, Accessibility 75%, React 60%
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
};

export default AnimatedRings;