// ThreeBoxes.jsx
import React, { useEffect, useRef } from "react";
import styles from "./ImageTextImage.module.css";
import adsImage from "./ads.png";
import iaapImage from "./iaap.png";
import BannerSeal from "./BannerSeal";
import Image from "next/image";

export default function ThreeBoxes() {
  const containerRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add animate class to all boxes when container comes into view
            const boxes = entry.target.querySelectorAll(`.${styles.box}`);
            boxes.forEach((box) => {
              (box as any).classList.add(styles.animate);
            });

            // Optional: Stop observing after animation triggers
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.2, // Trigger when 20% of the component is visible
        rootMargin: "0px 0px -50px 0px", // Trigger slightly before fully in view
      }
    );

    // Store the current ref value in a variable
    const currentContainer = containerRef.current;

    if (currentContainer) {
      observer.observe(currentContainer);
    }

    // Cleanup
    return () => {
      if (currentContainer) {
        observer.unobserve(currentContainer);
      }
    };
  }, []);

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Left box with BannerSeal component */}
      <div className={styles.box}>
        <BannerSeal />
      </div>

      {/* Middle box with title and paragraph */}
      <div className={styles.box}>
        {/* <h2 className={styles.title}>Certified</h2> */}
        <p className={styles.paragraph}>
          I&apos;m a Certified Accessible Document Specialist (ADS) through the
          International Association of Accessibility Professionals (IAAP). This
          certification ensures your documents are remediated to the highest
          standards of accessibility, following WCAG and Section 508 guidelines.
          With a focus on clarity, usability, and compliance, I help make
          digital content inclusive and barrier-free for all users.
        </p>
      </div>

      {/* Right box with iaap.png */}
      <div className={styles.box}>
        <Image
          src={typeof iaapImage === "string" ? iaapImage : iaapImage.src}
          alt="International Association of Accessibility Professionals (IAAP) official logo"
          className={styles.image}
          width={200} // Adjust these values based on your actual image dimensions
          height={100}
        />
      </div>
    </div>
  );
}
