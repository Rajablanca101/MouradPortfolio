// TextSkewedux.jsx
import React, { useState } from "react";
import styles from "./TextSkewedux.module.css";

const TextSkewedux = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const isFlat = (index) => {
    if (hoveredIndex === null) return false;

    // Current element is flat
    if (index === hoveredIndex) return true;

    // Adjacent element logic based on even/odd
    if ((hoveredIndex + 1) % 2 === 0) {
      // Even index (0-based), previous element is flat
      return index === hoveredIndex - 1;
    } else {
      // Odd index, next element is flat (unless it's the last in word)
      return index === hoveredIndex + 1 && !isLastInWord(hoveredIndex);
    }
  };

  const isLastInWord = (index) => {
    return index === 3 || index === 11 || index === 17;
  };

  const getWordType = (index) => {
    if (index <= 3) return "user";
    if (index <= 11) return "centered";
    return "design";
  };

  const renderSpan = (letter, index, type) => {
    const baseClass = styles.skewSpan;
    const flatClass = isFlat(index) ? styles.flat : "";
    const typeClass =
      type === "centered" ? styles.alt : type === "design" ? styles.css : "";
    const lastClass = isLastInWord(index) ? styles.last : "";

    return (
      <span
        key={index}
        className={`${baseClass} ${flatClass} ${typeClass} ${lastClass}`}
        onMouseEnter={() => handleMouseEnter(index)}
        onMouseLeave={handleMouseLeave}
      >
        {letter}
      </span>
    );
  };

  return (
    <div className={styles.skewedContainer} aria-hidden="true">
      <div
        className={`${styles.row} ${styles.skewTitle}`}
      >
        <span className={styles.wordWrapper}>
          {renderSpan("U", 0, "user")}
          {renderSpan("S", 1, "user")}
          {renderSpan("E", 2, "user")}
          {renderSpan("R", 3, "user")}
        </span>
        <span className={styles.space}>
          &nbsp;
        </span>
        <span className={styles.wordWrapper}>
          {renderSpan("C", 4, "centered")}
          {renderSpan("E", 5, "centered")}
          {renderSpan("N", 6, "centered")}
          {renderSpan("T", 7, "centered")}
          {renderSpan("E", 8, "centered")}
          {renderSpan("R", 9, "centered")}
          {renderSpan("E", 10, "centered")}
          {renderSpan("D", 11, "centered")}
        </span>
        <span className={styles.space}>
          &nbsp;
        </span>
        <span className={styles.wordWrapper}>
          {renderSpan("D", 12, "design")}
          {renderSpan("E", 13, "design")}
          {renderSpan("S", 14, "design")}
          {renderSpan("I", 15, "design")}
          {renderSpan("G", 16, "design")}
          {renderSpan("N", 17, "design")}
        </span>
      </div>
    </div>
  );
};

export default TextSkewedux;