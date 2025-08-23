import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import styles from "./BannerLine.module.css";
import SkillApp from "./BannerLine.svg";
import BannerLinePhone from "./BannerLinePhone.svg";

const BannerLine = React.memo(() => {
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
        src={isMobile ? BannerLinePhone : SkillApp}
        alt="Skill Apps application interface"
        className={styles.image}
        loading="lazy"
        width={800}
        height={400}
      />
    </div>
  );
});

BannerLine.displayName = 'BannerLine';

export default BannerLine;