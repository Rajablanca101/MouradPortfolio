import React, { useState } from "react";
import styles from "./TextSkewedBranding.module.css";

const TextSkewedBranding = () => {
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
      // Odd index, next element is flat
      return index === hoveredIndex + 1;
    }
  };

  const renderSpan = (letter, index, type) => {
    const baseClass = styles.skewSpan;
    const flatClass = isFlat(index) ? styles.flat : "";
    const typeClass =
      type === "shapes" ? styles.alt : type === "typefaces" ? styles.css : "";

    return (
      <span
        key={index}
        className={`${baseClass} ${flatClass} ${typeClass}`}
        data-letter={letter}
        onMouseEnter={() => handleMouseEnter(index)}
        onMouseLeave={handleMouseLeave}
        aria-hidden="true"
      >
        {letter}
      </span>
    );
  };

  return (
    <div className={styles.skewedContainer}>
      <h1 
        className={`${styles.row} ${styles.skewTitle}`}
        aria-hidden="true"
        role="presentation"
      >
        <span className={styles.wordWrapper}>
          {renderSpan("C", 0, "colors")}
          {renderSpan("O", 1, "colors")}
          {renderSpan("L", 2, "colors")}
          {renderSpan("O", 3, "colors")}
          {renderSpan("R", 4, "colors")}
          {renderSpan("S", 5, "colors")}
        </span>
        <span className={styles.space}>&nbsp;</span>
        <span className={styles.wordWrapper}>
          {renderSpan("S", 6, "shapes")}
          {renderSpan("H", 7, "shapes")}
          {renderSpan("A", 8, "shapes")}
          {renderSpan("P", 9, "shapes")}
          {renderSpan("E", 10, "shapes")}
          {renderSpan("S", 11, "shapes")}
        </span>
        <span className={styles.break}></span>
        <span className={styles.wordWrapper}>
          {renderSpan("T", 12, "typefaces")}
          {renderSpan("Y", 13, "typefaces")}
          {renderSpan("P", 14, "typefaces")}
          {renderSpan("E", 15, "typefaces")}
          {renderSpan("F", 16, "typefaces")}
          {renderSpan("A", 17, "typefaces")}
          {renderSpan("C", 18, "typefaces")}
          {renderSpan("E", 19, "typefaces")}
          {renderSpan("S", 20, "typefaces")}
        </span>
      </h1>
    </div>
  );
};

export default TextSkewedBranding;