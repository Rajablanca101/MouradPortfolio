import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./BannerPac.module.css";
import imgPac from "./PAC.webp";

declare const IntersectionObserver: any;

const BannerPac = () => {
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
      aria-labelledby="accessibility-heading"
      data-theme={isDarkMode ? "dark" : "light"}
    >
      <div
        className={`${styles.imageWrapper} ${isVisible ? styles.visible : ""}`}
      >
        <Image
          src={imgPac}
          alt=""
          className={styles.image}
          aria-hidden="true"
          width={500} // Adjust based on your actual image dimensions
          height={600} // Adjust based on your actual image dimensions
          style={{
            width: "100%",
            height: "auto",
          }}
          priority={false}
          quality={90}
        />
      </div>
      <div className={styles.content}>
        <h1 id="accessibility-heading">Telling is Good, Showing is Better</h1>
        <div className={styles.textContainer}>
          <p className="paragraph">
           As the most widely accepted accessibility format, the PDF stands out for its compatibility and reliability—especially when compared to Microsoft Office or Google Suite. With Adobe Acrobat, you don&rsquo;t just tell your accessibility story—you show it. Paired with tools like PAC 2024, you can verify and prove that your document meets rigorous accessibility standards.
          </p>
          <p className="paragraph">
           As a certified Accessible Document Specialist (ADS), I take your documents to the highest level—ensuring they are fully remediated and compliant with the latest WCAG standards.
          </p>
        </div>
      </div>
    </main>
  );
};

export default BannerPac;