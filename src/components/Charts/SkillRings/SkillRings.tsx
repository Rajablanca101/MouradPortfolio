import React from "react";
import SkillsAnimation from "./SkillAnimation.jsx";
import styles from "./SkillRings.module.css";

const SkillRings = () => {
  const {
    skills,
    animatedLevels,
    center,
    baseRadius,
    ringWidth,
    gap,
    circumference,
    sectionRef,
  } = SkillsAnimation();

  return (
    <section className={styles.skillsSection} ref={sectionRef}>
      <h2 className={styles.title}>My Skills</h2>
      <svg
        width="320"
        height="320"
        viewBox="0 0 200 200"
        className={styles.skillsSvg}
      >
        <g>
          {skills.map(({ skill, color }, i) => {
            const radius = baseRadius - i * (ringWidth + gap);
            const circ = circumference(radius);
            const level = animatedLevels[i];
            const dashOffset = circ - (level / 100) * circ;

            if (radius <= 0) return null;

            return (
              <g key={skill}>
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  stroke="#e0e0e0"
                  strokeWidth={ringWidth}
                  fill="none"
                  opacity="0.2"
                />
                <circle
                  cx={center}
                  cy={center}
                  r={radius}
                  stroke={color}
                  strokeWidth={ringWidth}
                  fill="none"
                  strokeDasharray={circ}
                  strokeDashoffset={circ}
                  className={styles.circleBar}
                  style={{ strokeDashoffset: dashOffset }}
                />
              </g>
            );
          })}
        </g>
      </svg>

      <div className={styles.skillsLegend}>
        {skills.map(({ skill, level, color }) => (
          <div key={skill} className={styles.legendItem}>
            <div
              className={styles.legendColorBox}
              style={{ backgroundColor: color }}
            />
            <span style={{ fontWeight: "600" }}>{skill}</span>
            <span style={{ color: "#555" }}>{level}%</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillRings;
