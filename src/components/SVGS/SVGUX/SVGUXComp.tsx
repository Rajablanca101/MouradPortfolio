import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useAnimation } from "../../../contexts/AnimationContext";
import styles from "./SVGUXComp.module.css";

// Import the images
import UXBothWebP from "../../../../public/images/UXBoth.webp";
import SVGUXImageSmall from "../../../../public/images/SVGUXImageSmall.svg";
import SVGUXImage from "../../../../public/images/SVGUXImage.svg";

const SVGUX = () => {
  const { isPaused } = useAnimation();
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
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
    if (isPaused || prefersReducedMotion) {
      return UXBothWebP;
    }
    return isMobile ? SVGUXImageSmall : SVGUXImage;
  };

  const currentSource = getImageSource();
  const isStaticImage =
    typeof currentSource === "object" ||
    currentSource.endsWith(".webp") ||
    currentSource.endsWith(".png");

  // Debug logging
  useEffect(() => {
    console.log("SVG Component Debug:", {
      currentSource,
      isStaticImage,
      isMobile,
      isPaused,
      prefersReducedMotion,
      imageError,
    });
  }, [
    currentSource,
    isStaticImage,
    isMobile,
    isPaused,
    prefersReducedMotion,
    imageError,
  ]);

  const handleImageError = (
    e: React.SyntheticEvent<HTMLImageElement | HTMLObjectElement>
  ) => {
    const target = e.currentTarget;
    const source = "src" in target ? target.src : (target as HTMLObjectElement).data;
    console.error("Image failed to load:", source);
    setImageError(true);
  };

  const handleImageLoad = (
    e: React.SyntheticEvent<HTMLImageElement | HTMLObjectElement>
  ) => {
    const target = e.currentTarget;
    const source = "src" in target ? target.src : (target as HTMLObjectElement).data;
    console.log("Image loaded successfully:", source);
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
