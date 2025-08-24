import React from "react";
import styles from "./TimeLineBranding.module.css";

interface TimeLineBrandingItemProps {
  date: string;
  title: string;
  company: string;
  description: string;
  isVisible: boolean;
  stepId: string;
  headingLevel?: number;
}

const TimeLineBrandingItem = ({
  date,
  title,
  company,
  description,
  isVisible,
  stepId,
  headingLevel = 2,
}: TimeLineBrandingItemProps) => {
  const Heading = `h${headingLevel}` as keyof JSX.IntrinsicElements;

  return (
    <>
      <time className={styles.textOne} dateTime={date}>
        {date}
      </time>

      <Heading
        className={styles.textTwo}
        id={`milestone-${stepId}-title`}
      >
        {title}
      </Heading>

      <div className={styles.textThree} aria-label="Process activities">
        {company}
      </div>

      <p
        className={styles.textFour}
        id={`milestone-${stepId}-description`}
        dangerouslySetInnerHTML={{ __html: description }}
      />
    </>
  );
};

export default TimeLineBrandingItem;