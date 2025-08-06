import React, { useState } from "react";
import Image from "next/image";
import styles from "./BannerSeal.module.css";

const BannerSeal = () => {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div className={styles.bannerWrapper}>
      <div
        onMouseDown={() => setIsPressed(true)}
        onMouseUp={() => setIsPressed(false)}
        onMouseLeave={() => setIsPressed(false)}
        className={`${styles.stampContainer} ${
          isPressed ? styles.pressed : ""
        }`}
      >
        {/* Outer decorative ring */}
        <div className={styles.outerRing}>
          {/* Inner circle */}
          <div className={styles.innerCircle}>
            {/* Curved MOURAD text at the top */}
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 240 240"
              className={`${styles.svgText} ${styles.mouradText}`}
              style={{
                transform: "rotate(3deg)",
              }}
            >
              <defs>
                <path id="top-curve" d="M 40, 113 A 80,80 0 0,1 200,113" />
              </defs>
              <text className={styles.curvedText} textAnchor="middle">
                <textPath href="#top-curve" startOffset="50%">
                  MOURAD
                </textPath>
              </text>
            </svg>

            {/* Curved PORTFOLIO text at the bottom */}
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 240 240"
              className={`${styles.svgText} ${styles.portfolioText}`}
              style={{
                transform: "rotate(-5deg)",
              }}
            >
              <defs>
                <path id="bottom-curve" d="M 10, 123 A 110,110 0 1,0 230,123" />
              </defs>
              <text className={styles.curvedText} textAnchor="middle">
                <textPath href="#bottom-curve" startOffset="50%">
                  PORTFOLIO
                </textPath>
              </text>
            </svg>
          </div>

          {/* Center content with rectangle background */}
          <div className={styles.centerRectangle}>
            {/* CERTIFIED text */}
            <div className={styles.certifiedText}>CERTIFIED</div>
          </div>
        </div>

        {/* Animated glow effect */}
        <div className={styles.glowEffect} />
      </div>

      {/* Text section */}
      <div className={styles.textSection}>
        <h1 >Accessible Document Specialist</h1>
        <p className={styles.description}>
   I&rsquo;m a Certified Accessible Document Specialist (ADS) through the International Association of Accessibility Professionals (IAAP). This certification ensures your documents are remediated to the highest standards of accessibility, following WCAG and Section 508 guidelines.
        </p>
      </div>

      {/* Image section */}
      <div className={styles.imageSection}>
        <Image
          src="/images/ads.webp"
          alt="ADS Certification"
          className={styles.showcaseImage}
          width={400} // Add appropriate width
          height={300} // Add appropriate height
          quality={90}
        />
      </div>
    </div>
  );
};

export default BannerSeal;