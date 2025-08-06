// WCAG FIXES: Fixed critical accessibility issues including aria role, alt text clarity
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useAnimation } from "../../../../contexts/AnimationContext";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import styles from "./ArtMassHall.module.css";
import ArtMassHallImage from "./ArtMassHall.webp";

const ArtMassHall = () => {
  const [isInView, setIsInView] = useState(false);
  const isDarkMode = useDarkMode();
  const containerRef = useRef(null);
  const { isPaused } = useAnimation();

  useEffect(() => {
    const currentRef = containerRef.current;
    
    const observer = new globalThis.IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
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

  const themeClass = isDarkMode ? "dark" : "light";

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${styles[themeClass]} ${
        isInView && !isPaused ? styles.inView : ""
      } ${isPaused ? styles.noAnimation : ""}`}
      data-theme={themeClass}
      data-animation-paused={isPaused}
      role="region"
      aria-label="Mass Hall Artwork Section"
    >
      <div
        className={`${styles.imageSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <div className={styles.imageWrapper}>
          <Image
            src={ArtMassHallImage}
            alt="Oil painting of Massachusetts Hall at Harvard University"
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
            className={styles.image}
          />
        </div>
      </div>

      <div
        className={`${styles.textSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <h2 className={styles.title}>Mass Hall</h2>
        <h3 className={styles.subtitle}>Oil On Canvas: 48 x 36 Inches</h3>
        <div className={styles.decorativeLine} aria-hidden="true"></div>
        <p className={styles.textContent}>
          Massachusetts Hall, Harvard&apos;s oldest building, is more than a
          historical landmark; it&apos;s the birthplace of the university&apos;s
          educational legacy. Dating back to its founding, this iconic structure
          epitomizes Harvard&apos;s commitment to intellectual pursuit. It symbolizes
          the epicenter of the university&apos;s scholarly journey.
          <br />
          <br />I titled it &ldquo;Veritas&apos; Big Bang&rdquo; to underscore its pivotal role
          in the inception of Harvard and the beginning of the modern education
          era. Inspired by the building&apos;s beauty, Massachusetts Hall is the
          first structure to greet me in the morning and the last to bid
          farewell as I leave the Harvard Campus. My special connection with
          this building fuels my perpetual wonder about its various aspects,
          from the reflecting sun on the roof and the magnificent squared
          windows to the patina that the crimson brick has developed throughout
          the years. I love it.
        </p>
      </div>
    </div>
  );
};

export default ArtMassHall;