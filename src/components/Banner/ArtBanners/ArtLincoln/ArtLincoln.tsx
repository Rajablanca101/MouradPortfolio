// WCAG FIXES: Accessibility improvements for WCAG 2.2 AA
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useAnimation } from "../../../../contexts/AnimationContext";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import styles from "./ArtLincoln.module.css";
import ArtLincolnImage from "./ArtLincoln.webp";

declare const IntersectionObserver: any;

const ArtLincoln = () => {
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
          if (entry.isIntersecting && !isInView) setIsInView(true);
        });
      },
      { threshold: 0.2, rootMargin: "-50px" }
    );

    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [isInView]);

  return (
    <section
      ref={containerRef}
      aria-labelledby="ArtLincoln-title"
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
          src={ArtLincolnImage}
          alt="Portrait of Abraham Lincoln rendered in black and white oil paint"
          width={400}
          height={533}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
          className={styles.image}
          priority
        />
      </div>

      <div
        className={`${styles.textSection} ${
          isInView && !isPaused ? styles.animate : ""
        }`}
      >
        <h2 className={styles.title} id="ArtLincoln-title">
          ArtLincoln
        </h2>
        <h3 className={styles.subtitle}>Oil On Canvas: 36 x 48 Inches</h3>
        <div className={styles.decorativeLine} aria-hidden="true"></div>
        <p className={styles.textContent}>
          This artwork serves as a tribute to Abraham ArtLincoln, a pivotal
          figure in ending slavery in the United States. Using black and white
          oil paint, my aim was to emphasize the theme of the suffering endured
          by enslaved individuals.
          <br />
          <br />
          The deliberate choice of a monochromatic palette symbolizes the stark
          contrast between oppression and liberation, representing the
          historical burden and the hope of emancipation under ArtLincoln&apos;s
          leadership. Each brushstroke reflects the tension between darkness and
          light, evoking the weight of injustice and the promise of freedom. The
          absence of color strips away distraction, inviting the viewer to
          confront the raw emotion of this chapter in history. Through this
          piece, I seek not only to honor ArtLincoln&apos;s legacy, but also to echo
          the voices of those who endured unimaginable hardship.
        </p>
      </div>
    </section>
  );
};

export default ArtLincoln;