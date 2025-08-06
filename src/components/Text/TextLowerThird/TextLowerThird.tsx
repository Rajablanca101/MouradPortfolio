import React, { useEffect, useRef, useState } from "react";
import styles from "./TextLowerThird.module.css";
import { useDarkMode } from "../../Hooks/useDarkMode";

const TextLowerThird = () => {
  const [isInView, setIsInView] = useState(false);
  const containerRef = useRef(null);
  const isDarkMode = useDarkMode();

  useEffect(() => {
    // Copy ref value to avoid stale closure warning
    const currentContainer = containerRef.current;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px",
      }
    );

    if (currentContainer) {
      observer.observe(currentContainer);
    }

    return () => {
      if (currentContainer) {
        observer.unobserve(currentContainer);
      }
    };
  }, []);

  return (
    // WCAG FIXES: Added proper semantic section with ARIA label for screen readers - CRITICAL WCAG FIX
    <section
      ref={containerRef}
      className={styles.container}
      aria-label="Explainer Videos Service Information"
      role="region"
    >
      <div
        className={`${styles.animatedBox} ${isInView ? styles.animate : ""}`}
        // WCAG FIXES: Added ARIA live region to announce content changes - CRITICAL WCAG FIX
        aria-live="polite"
        aria-label="Service presentation with animated elements"
      >
        <div className={styles.animatedTitle}>
          {/* WCAG FIXES: Added ARIA hidden to decorative element - CRITICAL WCAG FIX */}
          <span className={styles.titleBlock} aria-hidden="true"></span>
          {/* WCAG FIXES: Changed to h2 for proper heading hierarchy and added ARIA label - CRITICAL WCAG FIX */}
          <h2
            aria-label="Explainer Videos Service"
            className={isDarkMode ? styles.titleDark : ""}
          >
            Explainer Videos
            {/* WCAG FIXES: Added ARIA hidden to decorative dot - CRITICAL WCAG FIX */}
            <span className={styles.titleDot} aria-hidden="true"></span>
          </h2>
        </div>
        <div className={styles.animatedRole}>
          {/* WCAG FIXES: Added ARIA hidden to decorative element - CRITICAL WCAG FIX */}
          <div className={styles.roleBlock} aria-hidden="true"></div>
          {/* WCAG FIXES: Added ARIA label for better screen reader context - CRITICAL WCAG FIX */}
          <p
            aria-label="Service benefit: For more reach"
            className={isDarkMode ? styles.roleDark : ""}
          >
            For more reach
          </p>
        </div>
      </div>
      {/* WCAG FIXES: Added screen reader only text for context - CRITICAL WCAG FIX */}
      <div className={styles.srOnly}>
        This section presents information about explainer video services with
        animated visual elements.
      </div>
    </section>
  );
};

export default TextLowerThird;