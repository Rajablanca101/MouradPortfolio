'use client'
import { useEffect, useState, useRef } from "react";
import styles from "./WideColorfulScrollbar.module.css";

declare var document: Document;
declare var window: Window;

const WideColorfulScrollbar = () => {
  const [scrollPosition, setScrollPosition] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const scrollbarRef = useRef(null);

  useEffect(() => {
    // Hide default browser scrollbar
    (document.body as any).classList.add(styles.hideScrollbar);
    
    return () => {
      (document.body as any).classList.remove(styles.hideScrollbar);
    };
  }, []);

  useEffect(() => {
    let scrollTimeout;
    let hideTimeout;

    const handleScroll = () => {
      if (isDragging) return;

      const scrollTop = window.pageYOffset;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      const scrollPercent = scrollTop / (documentHeight - windowHeight);
      setScrollPosition(scrollPercent);
      setIsScrolling(true);
      setIsVisible(true);
      setLastScrollTop(scrollTop);

      clearTimeout(scrollTimeout);
      clearTimeout(hideTimeout);

      scrollTimeout = setTimeout(() => {
        setIsScrolling(false);
      }, 150);

      hideTimeout = setTimeout(() => {
        if (!isDragging) {
          setIsVisible(false);
        }
      }, 2000);
    };

    (window as any).addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      (window as any).removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
      clearTimeout(hideTimeout);
    };
  }, [lastScrollTop, isDragging]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging) return;

      const windowHeight = window.innerHeight;
      const scrollbarHeight = 50;
      const availableSpace = windowHeight - scrollbarHeight;
      
      const mouseY = e.clientY;
      const newPosition = Math.max(0, Math.min(1, mouseY / availableSpace));
      
      const documentHeight = document.documentElement.scrollHeight;
      const windowViewHeight = window.innerHeight;
      const maxScroll = documentHeight - windowViewHeight;
      const targetScrollTop = newPosition * maxScroll;
      
      setScrollPosition(newPosition);
      (window as any).scrollTo({ top: targetScrollTop, behavior: "auto" });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      (document.body as any).style.userSelect = "";
      (document.body as any).style.cursor = "";
    };

    if (isDragging) {
      (document.body as any).style.userSelect = "none";
      (document.body as any).style.cursor = "grabbing";
      (document as any).addEventListener("mousemove", handleMouseMove);
      (document as any).addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      (document as any).removeEventListener("mousemove", handleMouseMove);
      (document as any).removeEventListener("mouseup", handleMouseUp);
    };
  }, [isDragging]);

  const handleMouseDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    setIsVisible(true);
  };

  const handleClick = () => {
    if (!isDragging) {
      if (scrollPosition >= 0.95) {
        (window as any).scrollTo({ top: 0, behavior: "smooth" });
      } else {
        (window as any).scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "smooth",
        });
      }
    }
  };

  const getScrollbarText = () => {
    const percentage = Math.round(scrollPosition * 100);
    return `${percentage}%`;
  };

  const getScrollbarStyle = () => {
    const windowHeight = typeof window !== 'undefined' ? window.innerHeight : 0;
    const scrollbarHeight = 50;
    const availableSpace = windowHeight - scrollbarHeight;
    const topPosition = scrollPosition * availableSpace;

    let red, green, blue;

    if (scrollPosition <= 0.5) {
      const ratio = scrollPosition / 0.5;
      red = Math.round(0 + (0 - 0) * ratio);
      green = Math.round(204 + (128 - 204) * ratio);
      blue = Math.round(102 + (255 - 102) * ratio);
    } else {
      const ratio = (scrollPosition - 0.5) / 0.5;
      red = Math.round(0 + (255 - 0) * ratio);
      green = Math.round(128 + (0 - 128) * ratio);
      blue = Math.round(255 + (255 - 255) * ratio);
    }

    const background = `rgb(${red}, ${green}, ${blue})`;

    return {
      background,
      top: `${topPosition}px`,
      cursor: isDragging ? "grabbing" : "grab",
    };
  };

  return (
    <div
      ref={scrollbarRef}
      className={`${styles.customScrollbar} ${!isVisible ? styles.hidden : ""} ${isScrolling ? styles.scrolling : ""}`}
      style={getScrollbarStyle()}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      role="presentation"
      aria-hidden="true"
    >
      <span className={styles.customScrollbarText} aria-hidden="true" data-percentage={getScrollbarText()}></span>
    </div>
  );
};

export default WideColorfulScrollbar;