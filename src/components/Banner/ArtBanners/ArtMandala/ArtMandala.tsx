// WCAG FIXES: ADDED ROLE AND LABELS TO MAIN REGION FOR SCREEN READER NAVIGATION
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useAnimation } from "../../../../contexts/AnimationContext";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import styles from "./ArtMandala.module.css";
import ArtMandalaImage from "./ArtMandala.webp";

declare const IntersectionObserver: any;

const ArtMandala = () => {
  const [isInView, setIsInView] = useState(false);
  const isDarkMode = useDarkMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const { isPaused } = useAnimation();

  useEffect(() => {
    if (!IntersectionObserver) return;
    
    const currentRef = containerRef.current;
    
    const observer = new IntersectionObserver(
      (entries: any[]) => {
        entries.forEach((entry: any) => {
          if (entry.isIntersecting && !isInView) {
            setIsInView(true);
          }
        });
      },
      { threshold: 0.2, rootMargin: "-50px" }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [isInView]);

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${
        isInView && !isPaused ? styles.inView : ""
      } ${isPaused ? styles.noAnimation : ""}`}
      data-theme={isDarkMode ? "dark" : "light"}
      data-animation-paused={isPaused}
      role="region"
      aria-labelledby="ArtMandala-title"
    >
      <div
        className={`${styles.textSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <h2 className={styles.title} id="ArtMandala-title">
          ArtMandala
        </h2>
        <h3 className={styles.subtitle}>Acrylic On Panel: 16 x 16 Inches</h3>
        <div className={styles.decorativeLine} aria-hidden="true"></div>
        <p className={styles.textContent}>
          The title &ldquo;ArtMandala 24&rdquo; signifies a deliberate repetition of a
          pattern 24 times, mirroring the hours in a day and creating a
          conceptual link between rhythmic repetition and the cyclic nature of
          time.
          <br />
          <br />
          In my interpretation, the artwork transforms into a dynamic
          representation resembling a painting-clock, where the repetitive
          pattern echoes the ticking of time, infusing the piece with a sense of
          movement. Each repetition serves as a visual marker, turning the
          composition into a manifestation of the passage of time. Through this
          naming choice, the artwork not only captivates visually but also
          engages viewers in a contemplative exploration of the interplay
          between art and temporal dimensions.
        </p>
      </div>
      <div
        className={`${styles.imageSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <div className={styles.imageWrapper}>
          <Image
            src={ArtMandalaImage}
            alt="Abstract ArtMandala painting in circular repetitive style"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
            className={styles.image}
          />
        </div>
      </div>
    </div>
  );
};

export default ArtMandala;