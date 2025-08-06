import { useState, useEffect, useRef, useCallback } from "react";
import { useAnimation } from "../../../contexts/AnimationContext";

declare const window: any;
declare const document: any;
declare const requestAnimationFrame: any;
declare const cancelAnimationFrame: any;
declare interface HTMLElement {
  getBoundingClientRect: () => any;
}

interface UseScrollZoomOptions {
  minScale?: number;
  maxScale?: number;
  threshold?: number;
}

// Memoize zoom class calculation
const ZOOM_CLASSES = {
  0.6: "zoom06",
  0.7: "zoom07",
  0.8: "zoom08",
  0.9: "zoom09",
  1.0: "zoom10",
  1.1: "zoom11",
  1.2: "zoom12",
  1.3: "zoom13",
  1.4: "zoom14",
} as const;

const getZoomClass = (scale: number): string => {
  const roundedScale = Math.round(scale * 10) / 10;

  // Use binary search for better performance
  if (roundedScale <= 0.6) return ZOOM_CLASSES[0.6];
  if (roundedScale >= 1.4) return ZOOM_CLASSES[1.4];

  // Find closest match
  const scales = Object.keys(ZOOM_CLASSES).map(Number);
  const closest = scales.reduce((prev, curr) =>
    Math.abs(curr - roundedScale) < Math.abs(prev - roundedScale) ? curr : prev
  );

  return ZOOM_CLASSES[closest as keyof typeof ZOOM_CLASSES];
};

const useScrollZoom = (options: UseScrollZoomOptions = {}) => {
  const { minScale = 0.6, maxScale = 1.4, threshold = 0.1 } = options;

  const [zoomClass, setZoomClass] = useState("zoom10");
  const imageRef = useRef<HTMLDivElement>(null);
  const { isPaused } = useAnimation();

  // Use refs to avoid recreating functions
  const rafIdRef = useRef<number>();
  const lastScrollRef = useRef<number>(0);

  // Memoized scroll handler
  const handleScroll = useCallback(() => {
    if (!imageRef.current) return;

    const rect = imageRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // Early exit if not in viewport
    if (rect.bottom < 0 || rect.top > windowHeight) {
      const outOfViewClass = getZoomClass(minScale);
      if (outOfViewClass !== zoomClass) {
        setZoomClass(outOfViewClass);
      }
      return;
    }

    // Calculate progress
    const progress = Math.max(
      0,
      Math.min(1, (windowHeight - rect.top) / (windowHeight + rect.height))
    );

    // Scale between minScale and maxScale
    const scale = minScale + progress * (maxScale - minScale);
    const newZoomClass = getZoomClass(scale);

    if (newZoomClass !== zoomClass) {
      setZoomClass(newZoomClass);
    }
  }, [zoomClass, minScale, maxScale]);

  useEffect(() => {
    // If animations are paused, set to maximum scale
    if (isPaused) {
      setZoomClass(getZoomClass(maxScale));
      return;
    }

    // Optimized scroll handler with RAF throttling
    const throttledHandleScroll = () => {
      const now = Date.now();
      const timeSinceLastScroll = now - lastScrollRef.current;

      // Throttle to ~60fps (16ms)
      if (timeSinceLastScroll < 16) {
        return;
      }

      lastScrollRef.current = now;

      // Cancel any pending animation frame
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }

      rafIdRef.current = requestAnimationFrame(handleScroll);
    };

    // Use passive listener for better scroll performance
    window.addEventListener("scroll", throttledHandleScroll, { passive: true });

    // Also listen to resize events
    window.addEventListener("resize", throttledHandleScroll, { passive: true });

    // Check initial state
    handleScroll();

    return () => {
      window.removeEventListener("scroll", throttledHandleScroll);
      window.removeEventListener("resize", throttledHandleScroll);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [handleScroll, isPaused, maxScale]);

  return { zoomClass, imageRef };
};

export default useScrollZoom;
