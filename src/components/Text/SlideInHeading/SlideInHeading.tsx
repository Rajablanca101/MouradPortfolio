import { useEffect, useRef, useState } from "react";
import styles from "./SlideInHeading.module.css";
import { useDarkMode } from "../../Hooks/useDarkMode";

interface SlideInHeadingProps {
  children?: React.ReactNode;
  className?: string;
}

function SlideInHeading({ children, className }: SlideInHeadingProps): JSX.Element {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const isDarkMode = useDarkMode();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.1 }
    );

    const current = headingRef.current;
    if (current) observer.observe(current as Element);

    return () => {
      if (current) observer.unobserve(current as Element);
    };
  }, []);

  return (
    <h2
      ref={headingRef}
      className={`${styles.slideHeading} ${isVisible ? styles.visible : ""} ${
        isDarkMode ? styles.slideHeadingDark : ""
      } ${className || ""}`}
    >
      <svg
        className={styles.quoteIcon}
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="currentColor"
        role="img"
        aria-labelledby="quote-icon-title"
        aria-describedby="quote-icon-desc"
      >
        <title id="quote-icon-title">Quote icon</title>
        <desc id="quote-icon-desc">Decorative quotation marks indicating testimonial section</desc>
        <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
      </svg>
      {children || "IN THEIR OWN WORDS"}
    </h2>
  );
}

export default SlideInHeading;
