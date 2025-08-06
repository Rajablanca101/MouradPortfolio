// WCAG FIXES: JSX FILE — ArtIvyStreet.tsx
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useAnimation } from "../../../../contexts/AnimationContext";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import styles from "./ArtIvyStreet.module.css";
import ArtIvyStreetImage from "./ArtIvyStreet.webp";

declare const window: any;
declare const IntersectionObserver: any;

const ArtIvyStreet = () => {
  const [isInView, setIsInView] = useState(false);
  const isDarkMode = useDarkMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const { isPaused } = useAnimation();

  useEffect(() => {
    // Browser environment check
    if (typeof window === 'undefined' || !IntersectionObserver) {
      return;
    }
    
    const currentRef = containerRef.current;
    
    const observer = new IntersectionObserver(
      (entries: any[]) => {
        entries.forEach((entry: any) => {
          if (entry.isIntersecting && !isInView) {
            setIsInView(true);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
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
      aria-labelledby="ivy-title"
      lang="en"
    >
      <div
        className={`${styles.textSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <h2 id="ivy-title" className={styles.title}>
          Ivy Street
        </h2>
        <h3 className={styles.subtitle}>Oil On Canvas: 48 x 36 Inches</h3>
        <div className={styles.decorativeLine}></div>
        <p className={styles.textContent}>
          In creating this painting, my goal is to encapsulate a momentous
          chapter in Harvard&apos;s history, marked by the historic appointment of
          its first black woman president. The title, &ldquo;30 Ivy Street,&rdquo; is chosen
          deliberately to symbolize Claudine Gay&apos;s significant role as the
          thirtieth president, adding a distinctive layer of meaning to the
          artistic narrative.
          <br />
          <br />
          This work strives to visually capture the essence of a transformative
          milestone, using color, composition, and symbolism to convey the
          magnitude of this breakthrough moment in Harvard&apos;s institutional
          history.
        </p>
      </div>

      <div
        className={`${styles.imageSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <div className={styles.imageWrapper}>
          <Image
            src={ArtIvyStreetImage}
            alt="Ivy Street artwork depicting Harvard's historic moment"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
            className={styles.image}
          />
        </div>
      </div>
    </div>
  );
};

export default ArtIvyStreet;