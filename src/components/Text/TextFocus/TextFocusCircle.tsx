import React, { useEffect, useRef, useState } from "react";
import { useAnimation } from "../../../contexts/AnimationContext";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./TextFocusCircle.module.css";

declare var window: Window;

/**
 * TextRevealCircle Component
 *
 * Creates a text reveal effect where red blurred text is hidden inside a moving
 * circular window, revealing green text underneath.
 *
 * @param {string} text - The text to display (default: "FOCUS ON INCLUSION")
 */
const TextRevealCircle = ({ text = "FOCUS ON INCLUSION" }) => {
  const { isPaused } = useAnimation();
  const isDarkMode = useDarkMode();
  
  // Reference to the container element for background color detection
  const containerRef = useRef(null);

  // State to track if device is mobile
  const [isMobile, setIsMobile] = useState(false);

  // Effect to detect and track mobile/desktop viewport
  useEffect(() => {
    // Function to check if viewport width is mobile size (≤768px)
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);

    // Check on mount
    checkMobile();

    // Add resize listener to update on viewport changes
    window.addEventListener("resize", checkMobile);

    // Cleanup listener on unmount
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  /**
   * Helper function to build className string based on conditions
   * @param {string} base - Base class name
   * @param {string} darkClass - Class to apply in dark mode
   * @param {string} mobileClass - Class to apply on mobile
   * @returns {string} Combined className string
   */
  const getClassName = (base, darkClass, mobileClass) => {
    let className = styles[base];
    if (isDarkMode && darkClass) className += ` ${styles[darkClass]}`;
    if (isMobile && mobileClass) className += ` ${styles[mobileClass]}`;
    return className;
  };

  // When animations are paused, show only the clear (green/yellow) text
  if (isPaused) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center relative px-4 w-full" aria-hidden="true">
        <div
          className={getClassName("container", null, "containerMobile")}
          ref={containerRef}
        >
          {/* Show only the clear text when animations are disabled */}
          <div
            className={getClassName(
              "greenText",
              "greenTextDark",
              "greenTextMobile"
            )}
            style={{
              clipPath: 'none', // Remove clip-path to show full text
              animation: 'none', // Disable animation
              background: 'transparent', // Remove background
              padding: '0' // Remove padding
            }}
          >
            {text}
          </div>
        </div>
      </div>
    );
  }

  // Normal animated state
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative px-4 w-full" aria-hidden="true">
      <div
        className={getClassName("container", null, "containerMobile")}
        ref={containerRef}
      >
        {/* Red blurred text - base layer, visible everywhere */}
        <div
          className={getClassName("redText", "redTextDark", "redTextMobile")}
        >
          {text}
        </div>

        {/* Green/Yellow text - only visible inside the moving circular clip-path */}
        <div
          className={getClassName(
            "greenText",
            "greenTextDark",
            "greenTextMobile"
          )}
        >
          {text}
        </div>

        {/* Moving border circle that follows the reveal window */}
        <div
          className={getClassName(
            "borderCircle",
            "borderCircleDark",
            "borderCircleMobile"
          )}
        >
          {/* Magnifier handle */}
          <div
            className={getClassName(
              "magnifierHandle",
              "magnifierHandleDark",
              "magnifierHandleMobile"
            )}
          />
        </div>
      </div>
    </div>
  );
};

export default TextRevealCircle;