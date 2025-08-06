import { useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./SiteLogos.module.css";

interface SiteLogosProps {
  className?: string;
  isDarkMode?: boolean;
}

export default function SiteLogos({
  className = "",
  isDarkMode = false,
}: SiteLogosProps) {
  const objectRef = useRef<HTMLObjectElement>(null);

  useEffect(() => {
    const handleLoad = () => {
      try {
        // Add additional safety checks
        if (!objectRef.current) return;

        // Wait a bit for the object to fully load
        setTimeout(() => {
          if (!objectRef.current?.contentDocument) return;

          const svgDoc = objectRef.current.contentDocument;
          if (!svgDoc || !svgDoc.documentElement) return;

          // Use any type to bypass TypeScript issues
          const svgDocument = svgDoc as any;

          // More robust query for animated elements
          const animatedElements = svgDocument.querySelectorAll(
            "animate, animateTransform, animateMotion, *[begin], *[dur]"
          );

          if (animatedElements && animatedElements.length > 0) {
            // Convert NodeList to Array to ensure forEach works
            Array.from(animatedElements).forEach((element: any) => {
              try {
                // Additional safety check for each element
                if (element && element.setAttribute) {
                  element.setAttribute("repeatCount", "1");

                  if (!element.hasAttribute("fill")) {
                    element.setAttribute("fill", "freeze");
                  }
                }
              } catch (elementError) {
                console.warn(
                  "Error processing animated element:",
                  elementError
                );
              }
            });
          }

          // Create and add style element with additional safety
          try {
            const style = svgDocument.createElementNS(
              "http://www.w3.org/2000/svg",
              "style"
            );

            if (style) {
              style.textContent = `
                * {
                  animation-iteration-count: 1 !important;
                  animation-fill-mode: forwards !important;
                }
              `;

              if (svgDocument.documentElement) {
                svgDocument.documentElement.appendChild(style);
              }
            }
          } catch (styleError) {
            console.warn("Error adding style to SVG:", styleError);
          }
        }, 100); // Small delay to ensure full loading
      } catch (error) {
        console.error("Error accessing SVG content:", error);
      }
    };

    const currentRef = objectRef.current;

    if (currentRef) {
      currentRef.addEventListener("load", handleLoad);

      // Check if already loaded with additional safety
      if (currentRef.contentDocument) {
        handleLoad();
      }
    }

    return () => {
      if (currentRef) {
        currentRef.removeEventListener("load", handleLoad);
      }
    };
  }, []);

  // Combine the passed className with dark mode class if needed
  const combinedClassName = `${className} ${isDarkMode ? styles.darkMode : ""}`;

  return (
    <div style={{ position: "relative" }}>
      <object
        ref={objectRef}
        type="image/svg+xml"
        data="/images/logo/mourad-logo.svg"
        className={combinedClassName}
        aria-label="Animated Logo"
        tabIndex={0}
        role="img"
        style={{
          pointerEvents: "none", // Prevent interaction issues
          display: "block",
        }}
        // Add error handling
        onError={() => {
          console.warn("SVG object failed to load");
        }}
      >
        {/* Fallback content */}
        <Image
          src="/mourad-logo.svg"
          alt="Mourad Portfolio Logo"
          width={100}
          height={60}
          style={{ pointerEvents: "none" }}
        />
      </object>
    </div>
  );
}
