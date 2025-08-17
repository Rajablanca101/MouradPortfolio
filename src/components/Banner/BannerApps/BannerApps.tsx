import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import styles from "./BannerApps.module.css";
import SkillApp from "./BannerApps.webp";
import BannerAppsPhone from "./BannerAppsPhone.webp";

const BannerApps = React.memo(() => {
  const [isMobile, setIsMobile] = useState(false);

  const checkScreenSize = useCallback(() => {
    setIsMobile(window.innerWidth <= 768);
  }, []);

  useEffect(() => {
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, [checkScreenSize]);

  return (
    <div className={styles.container}>
      <Image
        src={isMobile ? BannerAppsPhone : SkillApp}
        alt="Skill Apps application interface"
        className={styles.image}
        loading="lazy"
        width={800}
        height={400}
      />
    </div>
  );
});

BannerApps.displayName = 'BannerApps';

export default BannerApps;