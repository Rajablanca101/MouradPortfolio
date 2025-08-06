// WCAG FIXES: Adjusted for alt text accuracy and added semantic role/labels for accessibility.
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useAnimation } from "../../../../contexts/AnimationContext";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import styles from "./ArtVanGogh.module.css";
import ArtVanGoghImage from "./ArtVanGogh.webp";

declare const IntersectionObserver: any;

const ArtVanGogh = () => {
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
      {
        threshold: 0.2,
        rootMargin: "-50px",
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
    <section
      ref={containerRef}
      role="region"
      aria-label="Van Gogh artwork description section"
      className={`${styles.container} ${
        isInView && !isPaused ? styles.inView : ""
      } ${isPaused ? styles.noAnimation : ""}`}
      data-theme={isDarkMode ? "dark" : "light"}
      data-animation-paused={isPaused}
    >
      <div
        className={`${styles.imageSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <Image
          src={ArtVanGoghImage}
          alt="Pixelated portrait inspired by Vincent van Gogh's self-portrait"
          width={500}
          height={500}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 500px"
          className={styles.image}
          priority
        />
      </div>

      <div
        className={`${styles.textSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <h2 className={styles.title}>Van Gogh</h2>
        <h3 className={styles.subtitle}>Oil On Canvas: 36 x 48 Inches</h3>
        <div className={styles.decorativeLine} aria-hidden="true"></div>
        <p className={styles.textContent}>
          Inspired by Vincent van Gogh, Self-portrait, the creation of a
          300-pixel portrait rendered in a pixelated style stands as a poignant
          representation of the evolving landscape of artistic expression in the
          digital age.
          <br /> <br />
          In a world increasingly shaped by technology, this pixelated artwork
          serves as a testament to the transformative impact of digital art on
          contemporary self-expression. The deliberate use of pixels, once
          relegated to the realm of computer graphics and early video games, has
          become a distinctive form of artistic language, encapsulating a fusion
          of nostalgia and modernity.
        </p>
      </div>
    </section>
  );
};

export default ArtVanGogh;