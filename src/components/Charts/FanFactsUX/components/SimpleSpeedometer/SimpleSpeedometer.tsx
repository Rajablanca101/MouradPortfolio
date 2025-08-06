import React, { useState, useEffect, useRef } from "react";
import styles from "./SimpleSpeedometer.module.css";

declare const IntersectionObserver: any;
declare const requestAnimationFrame: any;

const SimpleSpeedometer = () => {
  const [currentValue, setCurrentValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Store ref value in a variable
    const containerElement = containerRef.current;
    
    const observer = new IntersectionObserver(
      ([entry]: IntersectionObserverEntry[]) => {
        if (entry.isIntersecting) {
          setCurrentValue(0);
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (containerElement) {
      observer.observe(containerElement);
    }

    return () => {
      if (containerElement) {
        observer.unobserve(containerElement);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const timer = setTimeout(() => {
      const startTime = Date.now();
      const duration = 2000;
      const targetValue = 80;

      const animate = () => {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);

        const easeInOut =
          progress < 0.5
            ? 2 * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;

        const animatedValue = easeInOut * targetValue;
        setCurrentValue(animatedValue);

        if (progress < 1) {
          requestAnimationFrame(animate);
        }
      };

      requestAnimationFrame(animate);
    }, 200);

    return () => clearTimeout(timer);
  }, [isVisible]);

  const angleInRadians = (currentValue / 100) * Math.PI;
  const needleX = 140 + 55 * Math.cos(Math.PI - angleInRadians);
  const needleY = 80 - 55 * Math.sin(Math.PI - angleInRadians);

  const arcCircumference = 172.8;
  const progressDash = (currentValue / 100) * arcCircumference;

  return (
    <div className={styles.container} ref={containerRef}>
      <div className={styles.header}>
        <span className={styles.title}>PRO TIP</span>
        <span className={styles.subtitle}>
          80% of people are willing to pay more for a better user experience
        </span>
      </div>

      <div className={styles.svgContainer}>
        <svg
          width="336"
          height="84"
          viewBox="0 0 280 70"
          className={styles.svg}
        >
          <text x="140" y="60" className={styles.text}>
            {Math.round(currentValue)}%
          </text>

          <path
            d="M 85 80 A 55 55 0 0 1 195 80"
            className={styles.backgroundArc}
          />

          <path
            d="M 85 80 A 55 55 0 0 1 195 80"
            className={styles.progressArc}
            strokeDasharray={`${progressDash} ${arcCircumference}`}
          />

          <line
            x1="140"
            y1="80"
            x2={needleX}
            y2={needleY}
            className={styles.needle}
          />

          <circle cx="140" cy="80" r="6" className={styles.centerDot} />
        </svg>
      </div>
    </div>
  );
};

export default SimpleSpeedometer;