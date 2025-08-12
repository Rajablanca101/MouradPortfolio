import React, { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./BannerApps.module.css";
import SkillApp from "./BannerApps.webp";
import BannerAppsPhone from "./BannerAppsPhone.webp";

const BannerApps = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  return (
    <div className={styles.container}>
      <Image
        src={isMobile ? BannerAppsPhone : SkillApp}
        alt="Skill Apps application interface"
        className={styles.image}
        priority
        width={800}
        height={400}
      />
    </div>
  );
};

export default BannerApps;