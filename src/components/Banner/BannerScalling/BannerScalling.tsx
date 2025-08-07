import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useDarkMode } from "../../Hooks/useDarkMode";
import useScrollZoom from "./UseScrollZoom";
import { useAnimation } from "../../../contexts/AnimationContext";
import styles from "./BannerScalling.module.css";
import VisualsLight from "./VisualsLight.webp";
import VisualsDark from "./VisualsDark.webp";

const BannerScalling = ({
  lightSrc = VisualsLight,
  darkSrc = VisualsDark,
  alt = "Mountain Landscape",
  minScale = 0.6,
  maxScale = 1.2,
}) => {
  const isDarkMode = useDarkMode();
  const { isPaused } = useAnimation();
  const { zoomClass, imageRef } = useScrollZoom({
    minScale,
    maxScale,
  });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const imageSrc = isClient ? (isDarkMode ? darkSrc : lightSrc) : darkSrc;

  const imageClassName = `${styles.zoomImage} ${
    zoomClass ? styles[zoomClass] : ""
  } ${isPaused ? styles.animationsPaused : ""}`;

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 480);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section
      className={styles.zoomScroll}
      aria-hidden="true"
      data-theme={isClient ? (isDarkMode ? "dark" : "light") : "dark"}
    >
      <div ref={imageRef} className={styles.imageContainer}>
        <Image
          src={imageSrc}
          alt=""
          className={imageClassName}
          loading="lazy"
          fill
          sizes="(max-width: 480px) 100vw, (max-width: 768px) 70vw, 70vw"
          style={{ 
            objectFit: isMobile ? "contain" : "cover", 
            objectPosition: "center" 
          }}
        />
      </div>
    </section>
  );
};

export default BannerScalling;
