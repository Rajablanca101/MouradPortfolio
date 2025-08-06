// WCAG FIXES: Added main landmark, ARIA roles, better semantic structure
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { useAnimation } from "../../../../contexts/AnimationContext";
import { useDarkMode } from "../../../Hooks/useDarkMode";
import styles from "./ArtKasbah.module.css";
import ArtKasbahImage from "./ArtKasbah.webp";

const ArtKasbah = () => {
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
      if (currentRef) observer.unobserve(currentRef);
    };
  }, [isInView]);

  const themeClass = isDarkMode ? "dark" : "light";

  return (
    <main>
      <div
        ref={containerRef}
        className={`${styles.container} ${styles[themeClass]} ${
          isInView && !isPaused ? styles.inView : ""
        } ${isPaused ? styles.noAnimation : ""}`}
        data-theme={themeClass}
        data-animation-paused={isPaused}
        role="region"
        aria-labelledby="ArtKasbah-title"
      >
        <div
          className={`${styles.imageSection} ${
            isInView && !isPaused ? styles.animate : ""
          }`}
        >
          <div className={styles.imageWrapper}>
            <Image
              src={ArtKasbahImage}
              alt="ArtKasbah artwork depicting Moroccan architecture by the sea"
              fill
              sizes="(max-width: 768px) 100vw, 700px"
              className={styles.image}
            />
          </div>
        </div>

        <div
          className={`${styles.textSection} ${
            isInView && !isPaused ? styles.animate : ""
          }`}
        >
          <h2 className={styles.title} id="ArtKasbah-title">
            ArtKasbah
          </h2>
          <h3 className={styles.subtitle}>Oil on Canvas: 72 x 36 Inches</h3>
          <div className={styles.decorativeLine} aria-hidden="true"></div>
          <p className={styles.textContent}>
            The ArtKasbah, commonly known as the &ldquo;old city,&rdquo; stands as a
            captivating and enduring monument integral to Morocco&apos;s cultural and
            architectural heritage. With roots tracing back centuries, these
            ancient ArtKasbahs contribute significantly to the country&apos;s rich
            history. Far from being inert vestiges, these ArtKasbahs are dynamic
            spaces actively used by the local population, blending ancient and
            modern elements.
            <br />
            <br />
            My focus was to mimic the harmony between man-made structures and
            the surrounding nature, where the sky blends with the color of the
            sea, reaching a point where it becomes challenging to discern where
            one ends and the other starts. The ArtKasbah, as a human-made
            element, seamlessly integrates with the surrounding nature,
            conveying the message that I&apos;m not an exception to the beauty of the
            sky and beach. The ArtKasbah has proven that art manifests not only
            on canvas, sculptures, and other platforms but also through the
            daily usage of building homes and establishing life.
          </p>
        </div>
      </div>
    </main>
  );
};

export default ArtKasbah;