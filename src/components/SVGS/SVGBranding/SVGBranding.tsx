// SVGBranding.tsx
import React from "react";
import Image from "next/image";
import { useAnimation } from "../../../contexts/AnimationContext";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./SVGBranding.module.css";
import SVGBrandingLight from "./SVGBrandingLight.svg";
import SVGBrandingDark from "./SVGBrandingDark.svg";
import BrandingWebP from "./BrandingBoth.webp";

const SVGBranding = () => {
  const { isPaused } = useAnimation();
  const { isDarkMode } = useDarkMode();

  // If animations are disabled, use WebP
  if (isPaused) {
    return (
      <div
        className={styles.svgBranding}
        aria-hidden="true"
        role="presentation"
      >
        <div className={styles.svgWrapper}>
          <Image
            src={BrandingWebP}
            alt=""
            className={styles.svgImage}
            width={800}
            height={600}
            priority
            style={{
              width: "100%",
              height: "auto",
            }}
          />
        </div>
      </div>
    );
  }

  // If animations are enabled, use SVG with theme switching
  return (
    <div className={styles.svgBranding} aria-hidden="true" role="presentation">
      {/* Light mode SVG - shown when NOT in dark mode */}
      {!isDarkMode && (
        <div className={styles.svgWrapper}>
          <object
            type="image/svg+xml"
            data={SVGBrandingLight}
            className={styles.svgObject}
            aria-hidden="true"
            tabIndex={-1}
          >
            <Image
              src={SVGBrandingLight}
              alt=""
              className={styles.svgImage}
              width={800}
              height={600}
              priority
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </object>
        </div>
      )}

      {/* Dark mode SVG - shown when dark mode is active */}
      {isDarkMode && (
        <div className={styles.svgWrapper}>
          <object
            type="image/svg+xml"
            data={SVGBrandingDark}
            className={styles.svgObject}
            aria-hidden="true"
            tabIndex={-1}
          >
            <Image
              src={SVGBrandingDark}
              alt=""
              className={styles.svgImage}
              width={800}
              height={600}
              priority
              style={{
                width: "100%",
                height: "auto",
              }}
            />
          </object>
        </div>
      )}
    </div>
  );
};

export default SVGBranding;
