import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useAnimation } from "../../../contexts/AnimationContext";
import styles from "./SVGUXComp.module.css";

// Import the images
import UXBothSVG from "./UXBoth.svg";
import SVGUXImageSmall from "./SVGUXImageSmall.svg";
import SVGUXImage from "./SVGUXImage.svg";

const SVGUX = () => {
  const { isPaused } = useAnimation();
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);

      // dd
    };

    const checkMotionPreference = () => {
      const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
      setPrefersReducedMotion(mediaQuery.matches);
    };

    checkScreenSize();
    checkMotionPreference();

    (window as any).addEventListener("resize", checkScreenSize);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionChange = (e: MediaQueryListEvent) =>
      setPrefersReducedMotion(e.matches);
    (mediaQuery as any).addEventListener("change", handleMotionChange);

    return () => {
      (window as any).removeEventListener("resize", checkScreenSize);
      (mediaQuery as any).removeEventListener("change", handleMotionChange);
    };
  }, []);

  // Determine which image to use
  const getImageSource = () => {
    if (isPaused) {
      return UXBothSVG;
    }
    return isMobile ? SVGUXImageSmall : SVGUXImage;
  };

  const currentSource = getImageSource();
  const isStaticImage =
    !isClient ||
    typeof currentSource === "object" ||
    currentSource.endsWith(".webp") ||
    currentSource.endsWith(".png") ||
    currentSource === UXBothSVG;


  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement | HTMLObjectElement>
  ) => {
    setImageError(true);
  };

  const handleImageLoad = (
    e: React.SyntheticEvent<HTMLImageElement | HTMLObjectElement>
  ) => {
    setImageError(false);
  };

  if (imageError) {
    return (
      <div
        className={styles.svgUX}
        style={{ background: "#f0f0f0", padding: "2rem", textAlign: "center" }}
      >
        <p>Image failed to load. Check console for details.</p>
        <small>
          Attempted to load:{" "}
          {typeof currentSource === "string" ? currentSource : "Image"}
        </small>
      </div>
    );
  }

  return (
    <div className={styles.svgUX} aria-hidden="true">
      {isStaticImage ? (
        <Image
          src={currentSource}
          alt=""
          className={styles.svgImage}
          aria-hidden="true"
          onError={handleImageError}
          onLoad={handleImageLoad}
          width={800}
          height={600}
          priority
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      ) : (
        <object
          type="image/svg+xml"
          data={currentSource as string}
          className={styles.svgObject}
          aria-hidden="true"
          onError={handleImageError}
          onLoad={handleImageLoad}
        >
          <Image
            src={currentSource}
            alt=""
            className={styles.svgImage}
            aria-hidden="true"
            onError={handleImageError}
            onLoad={handleImageLoad}
            width={800}
            height={600}
            priority
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </object>
      )}
    </div>
  );
};

export default SVGUX;
