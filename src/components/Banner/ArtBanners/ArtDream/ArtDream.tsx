import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useAnimation } from "../../../../contexts/AnimationContext";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import styles from "./ArtDream.module.css";
import ArtDreamImage from "./ArtDream.webp";

declare type IntersectionObserverEntry = any;

const ArtDream: React.FC = () => {
  const [isInView, setIsInView] = useState<boolean>(false);
  const isDarkMode = useDarkMode();
  const containerRef = useRef<HTMLDivElement>(null);
  const { isPaused } = useAnimation();

  // Separate effect for page refresh handling - runs only once on mount
  useEffect(() => {
    // Ensure page starts at correct position on load
    const globalWindow = typeof globalThis !== 'undefined' && typeof (globalThis as any).window !== 'undefined' ? (globalThis as any).window : null;
    if (globalWindow && globalWindow.performance) {
      // Check if page was refreshed using modern Navigation API or fallback
      const navigation = (globalWindow.performance as any).navigation;
      if (navigation && navigation.type === 1) {
        // Page was refreshed
        (globalWindow as any).scrollTo(0, 0);
      }
    }
  }, []); // Empty dependency array - runs only once on mount

  useEffect(() => {
    // Intersection Observer for scroll animation
    const globalWindow = typeof globalThis !== 'undefined' && typeof (globalThis as any).window !== 'undefined' ? (globalThis as any).window : null;
    if (globalWindow && 'IntersectionObserver' in globalWindow) {
      const IntersectionObserverConstructor = globalWindow.IntersectionObserver;
      const observer = new IntersectionObserverConstructor(
        (entries: IntersectionObserverEntry[]) => {
          entries.forEach((entry: IntersectionObserverEntry) => {
            if (entry.isIntersecting && !isInView) {
              setIsInView(true);
            }
          });
        },
        {
          threshold: 0.2,
          rootMargin: "-50px",
        }
      );

      if (containerRef.current) {
        observer.observe(containerRef.current);
      }

      return () => {
        observer.disconnect();
      };
    }
  }, [isInView]);

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${
        isInView && !isPaused ? styles.inView : ""
      } ${isPaused ? styles.noAnimation : ""}`}
      data-theme={isDarkMode ? "dark" : "light"}
      data-animation-paused={isPaused ? "true" : "false"}
    >
      <div
        className={`${styles.imageSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <div className={styles.imageWrapper}>
          <Image
            src={ArtDreamImage}
            alt="Portrait of Martin Luther King Jr. created with honeycomb patterns in golden tones"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.image}
            priority // Add this if the image is above the fold
          />
        </div>
      </div>

      <div
        className={`${styles.textSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <h2 className={styles.title}>ArtDream</h2>
        <h3 className={styles.subtitle}>
          Acrylic On Wood Panel: 24 x 18 Inches
        </h3>
        <div className={styles.decorativeLine}></div>
        <p className={styles.description}>
          Homage to a man who played a significant role in shaping both U.S. and
          global history. The portrayal of MLK in this painting, crafted from
          honeycomb shapes, symbolizes his establishment of a collaborative
          network for the civil rights movement.
          <br />
          <br />
          The honeycombs in the artwork can be interpreted in two ways: Some may
          see them spreading out and dispersing as a symbol that the current
          generations struggle to uphold MLK&apos;s spirit; others may observe the
          honeycombs converging and building the picture, indicating a
          continuous attraction and reinforcement of his legacy. The
          interpretation is left to you.
        </p>
      </div>
    </div>
  );
};

export default ArtDream;