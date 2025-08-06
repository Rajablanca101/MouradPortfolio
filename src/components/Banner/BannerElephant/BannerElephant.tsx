import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./BannerElephant.module.css";
import imgElephant from "./Elephant.webp";

declare const IntersectionObserver: any;

export default function BannerElephant({ imageAlt = "Elephant illustration" }) {
  const [isVisible, setIsVisible] = useState(false);
  const isDarkMode = useDarkMode();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!IntersectionObserver) return;
    
    const observer = new IntersectionObserver(
      ([entry]: any[]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <main
      ref={sectionRef}
      className={styles.section}
      role="main"
      aria-label="Accessibility compliance information"
      data-theme={isDarkMode ? "dark" : "light"}
    >
      <div className={styles.content}>
        <h1 aria-level={2}>It&rsquo;s Time to Address the Elephant in the Room</h1>
        <p className="paragraph">
        Whether it&rsquo;s a Word document, PowerPoint presentation, or PDF, accessibility is the key to effective communication with your audience.
          <br />
          <br />
    Educating ourselves on ADA, Section 508, and WCAG standards is essential to ensure that all design elements are inclusive and compliant.
        </p>
      </div>
      <div
        className={`${styles.imageWrapper} ${isVisible ? styles.visible : ""}`}
      >
        <Image
          src={imgElephant}
          alt=""
          className={styles.image}
          role="presentation"
          aria-hidden="true"
          style={{
            width: "100%",
            height: "auto",
          }}
          width={600} // Set actual width of your image
          height={400} // Set actual height of your image
          priority={false}
          quality={90}
        />
      </div>
    </main>
  );
}