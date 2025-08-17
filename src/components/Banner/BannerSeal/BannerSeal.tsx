import React, { useState } from "react";
import Image from "next/image";
import styles from "./BannerSeal.module.css";

const BannerSeal = () => {
  const [isPressed, setIsPressed] = useState(false);

  return (
    <div className={styles.bannerWrapper}>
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

      {/* Text section */}
      <div className={styles.textSection}>
        <h1 >Accessible Document Specialist</h1>
        <p className={styles.description}>
   I&rsquo;m a Certified Accessible Document Specialist (ADS) through the International Association of Accessibility Professionals (IAAP). This certification ensures your documents are remediated to the highest standards of accessibility, following WCAG and Section 508 guidelines.
        </p>
      </div>
    </div>
  );
};

export default BannerSeal;