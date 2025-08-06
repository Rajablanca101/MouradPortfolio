import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useAnimation } from "../../../contexts/AnimationContext";
import styles from "./SVGTypo.module.css";
import SVGTypoimage from "./SVGTypo.svg";
import TypoWebP from "./TypoBoth.webp";

const SVGTypo = () => {
  const { isPaused } = useAnimation();
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const objectRef = useRef<HTMLObjectElement>(null);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    // Store the current ref value in a variable to use in cleanup
    const containerElement = containerRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedRef.current) {
            setIsVisible(true);
            hasAnimatedRef.current = true;

            // Only attempt to start animations if animations are enabled
            if (!isPaused) {
              const attemptToStartAnimations = () => {
                if (objectRef.current && objectRef.current.contentDocument) {
                  try {
                    const svgDoc = objectRef.current.contentDocument;
                    const svgElement = svgDoc.documentElement;

                    const animations = svgElement.querySelectorAll(
                      "animate, animateTransform, animateMotion"
                    );
                    animations.forEach((anim: SVGAnimationElement) => {
                      if (anim.beginElement) {
                        anim.beginElement();
                      }
                    });

                    (svgElement as any).classList.add("animate");

                    return true;
                  } catch (e) {
                    console.log("SVG not ready yet");
                    return false;
                  }
                }
                return false;
              };

              if (!attemptToStartAnimations()) {
                if (objectRef.current) {
                  objectRef.current.addEventListener("load", () => {
                    attemptToStartAnimations();
                  });
                }
              }
            }
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px",
      }
    );

    if (containerElement) {
      observer.observe(containerElement as Element);
    }

    return () => {
      if (containerElement) {
        observer.unobserve(containerElement as Element);
      }
    };
  }, [isPaused]);

  // If animations are disabled, use WebP
  if (isPaused) {
    return (
      <div
        ref={containerRef}
        className={`${styles.svgTypo} ${isVisible ? styles.visible : ""}`}
        aria-hidden="true"
      >
        <Image
          src={TypoWebP}
          alt=""
          className={styles.svgImage}
          width={800}
          height={400}
          priority
          style={{
            width: "70%",
            height: "auto",
            display: "block",
            margin: "0 auto",
          }}
          onError={(e) => {
            console.error("WebP failed to load:", e);
          }}
        />
      </div>
    );
  }

  // If animations are enabled, use SVG with intersection observer and animations
  return (
    <div
      ref={containerRef}
      className={`${styles.svgTypo} ${isVisible ? styles.visible : ""}`}
      aria-hidden="true"
    >
      <object
        ref={objectRef}
        type="image/svg+xml"
        data={SVGTypoimage}
        className={styles.svgObject}
        aria-hidden="true"
      >
        <Image
          src={SVGTypoimage}
          alt=""
          className={styles.svgImage}
          width={800}
          height={400}
          priority
          style={{
            width: "100%",
            height: "auto",
          }}
        />
      </object>
    </div>
  );
};

export default SVGTypo;
