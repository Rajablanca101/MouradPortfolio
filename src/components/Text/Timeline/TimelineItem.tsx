import React from "react";
import styles from "./Timeline.module.css";

interface TimelineItemProps {
  date: string;
  title: string;
  company: string;
  description: string;
  isVisible: boolean;
  stepId: string;
  headingLevel?: number;
}

// WCAG FIXES: CRITICAL WCAG FIX - Enhanced TimelineItem with proper semantic structure and ARIA
const TimelineItem = ({
  date,
  title,
  company,
  description,
  isVisible,
  stepId,
  headingLevel = 2,
}: TimelineItemProps) => {
  // Dynamically create the heading element based on the level prop
  const Heading = `h${headingLevel}` as keyof JSX.IntrinsicElements;

  return (
    <>
      {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper semantic time element */}
      <time className={styles.textOne} dateTime={date}>
        {date}
      </time>

      {/* WCAG FIXES: CRITICAL WCAG FIX - Dynamic heading level for proper hierarchy */}
      <Heading
        className={styles.textTwo}
        id={`milestone-${stepId}-title`}
      >
        {title}
      </Heading>

      {/* WCAG FIXES: CRITICAL WCAG FIX - Added semantic emphasis for company info */}
      <div className={styles.textThree} aria-label="Process activities">
        {company}
      </div>

      {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper description with ID for aria-describedby */}
      <p
        className={styles.textFour}
        id={`milestone-${stepId}-description`}
      >
        {description}
      </p>
    </>
  );
};

export default TimelineItem;