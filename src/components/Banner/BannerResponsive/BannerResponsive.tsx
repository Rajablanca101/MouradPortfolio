import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import styles from "./BannerResponsive.module.css";
import SkillApp from "./Responsive.svg";
import ResponsivePhone from "./ResponsivePhone.svg";

const BannerResponsive = React.memo(() => {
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
        src={isMobile ?ResponsivePhone : SkillApp}
        alt="Skill Apps application interface"
        className={styles.image}
        loading="lazy"
        width={800}
        height={400}
      />
    </div>
  );
});

BannerResponsive.displayName = 'BannerApps';

export default BannerResponsive;