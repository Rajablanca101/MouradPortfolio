import React, { useState, useEffect } from "react";
import { useAnimation } from "../../../contexts/AnimationContext"; // Add this import
import styles from "./BannerYellow.module.css";

const BannerYellow = () => {
  const { isPaused } = useAnimation(); // Use the animation context
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);
  const [textAnimation, setTextAnimation] = useState({
    left: { opacity: 0, translateY: 300 },
    right: { opacity: 0, translateY: -300 },
  });

  // Reset to initial state when animations are paused
  useEffect(() => {
    if (isPaused) {
      setRotation(0);
      setScale(1);
      setTextAnimation({
        left: { opacity: 0, translateY: 300 },
        right: { opacity: 0, translateY: -300 },
      });
    }
  }, [isPaused]);

  useEffect(() => {
    const handleScroll = () => {
      // Don't update animations if paused
      if (isPaused) return;
      
      const gradientBox = (globalThis.document as any)?.getElementById("gradient-box");
      if (!gradientBox) return;

      const rect = gradientBox.getBoundingClientRect();
      const scrollY = globalThis.scrollY || globalThis.pageYOffset;
      const maxScroll = 300;

      // Calculate text animation progress
      const scrollProgress = Math.min(scrollY / maxScroll, 1);
      const newOpacity = scrollProgress;

      // Text animations
      const leftStartY = 300;
      const leftTranslateY = leftStartY - scrollProgress * leftStartY;
      const rightStartY = -300;
      const rightTranslateY = rightStartY + scrollProgress * Math.abs(rightStartY);

      setTextAnimation({
        left: { opacity: newOpacity, translateY: leftTranslateY },
        right: { opacity: newOpacity, translateY: rightTranslateY },
      });

      // Letter A rotation and scale
      if (rect.top <= 0) {
        const scrolledPast = Math.abs(rect.top);
        const newRotation = Math.min(scrolledPast / 8, 90);
        const rotationProgress = newRotation / 90;
        const newScale = 1 + rotationProgress * 4;

        setRotation(newRotation);
        setScale(newScale);
      } else {
        setRotation(0);
        setScale(1);
      }
    };

    globalThis.addEventListener("scroll", handleScroll);
    return () => globalThis.removeEventListener("scroll", handleScroll);
  }, [isPaused]); // Add isPaused to dependencies

  return (
    <div className={styles.bannerWrapper} aria-hidden="true">
      <div id="gradient-box" className={styles.gradientBox}>
        {/* Left Section Content */}
        <div
          className={styles.leftText}
          style={{
            opacity: textAnimation.left.opacity,
            transform: `translateY(${textAnimation.left.translateY - 70}px)`,
            // Disable transitions when animations are paused
            transition: isPaused ? 'none' : undefined,
          }}
        >
          {/* Content can be added here if needed */}
        </div>

        {/* Right Section Content */}
        <div
          className={styles.rightText}
          style={{
            opacity: textAnimation.right.opacity,
            transform: `translateY(${textAnimation.right.translateY - 50}px)`,
            // Disable transitions when animations are paused
            transition: isPaused ? 'none' : undefined,
          }}
        >
          {/* Content can be added here if needed */}
        </div>

        {/* Rotated Accessibility Text */}
        <div
          className={styles.accessibilityText}
          style={{
            opacity: textAnimation.right.opacity,
            transform: `translateX(${textAnimation.right.translateY}px) rotate(-90deg)`,
            // Disable transitions when animations are paused
            transition: isPaused ? 'none' : undefined,
          }}
        >
          <h3>Accessibility</h3>
        </div>

        {/* Large Letter A */}
        <div
          className={styles.letterA}
          style={{
            transform: `rotate(${rotation}deg) scale(${scale}) translateY(-100px)`,
            // Disable transitions when animations are paused
            transition: isPaused ? 'none' : undefined,
          }}
        >
          A
        </div>
      </div>
    </div>
  );
};

export default BannerYellow;