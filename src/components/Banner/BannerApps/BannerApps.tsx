import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./BannerApps.module.css";
import SkillApp from "./BannerApps.webp";
import BannerAppsPhone from "./BannerAppsPhone.webp";

const BannerApps = () => {
  // Initialize with a default value that matches your SSR expectation
  // Using null to detect initial load
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    // This entire effect only runs on the client
    const checkScreenSize = () => {
      setIsMobile(globalThis.innerWidth <= 768);
    };

    // Initial check
    checkScreenSize();

    // Add resize listener
    globalThis.addEventListener("resize", checkScreenSize);

    // Cleanup
    return () => {
      globalThis.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  const altText =
    "Skill Apps application interface showing skill tracking and management features";

  // During SSR or initial load, use desktop image as default
  // This prevents hydration mismatches
  const imageSrc =
    isMobile === null ? SkillApp : isMobile ? BannerAppsPhone : SkillApp;

  return (
    <section
      className={styles.banner}
      aria-label="Skill Apps application preview"
    >
      <div className={styles.bannerImageContainer}>
        <Image
          src={imageSrc}
          alt={altText}
          fill
          priority
          sizes="(max-width: 480px) 100vw, (max-width: 768px) 95vw, 80vw"
          style={{
            objectFit: isMobile ? "cover" : "contain",
            objectPosition: "center",
          }}
        />
      </div>
    </section>
  );
};

export default BannerApps;
