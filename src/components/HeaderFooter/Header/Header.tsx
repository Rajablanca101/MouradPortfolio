"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";
import logoStyles from "./SiteLogos.module.css";
import SiteLogos from "./SiteLogos";

// Complete DOM type declarations
declare global {
  interface EventListener {
    (evt: Event): void;
  }
  
  interface EventInit {
    bubbles?: boolean;
    cancelable?: boolean;
    composed?: boolean;
  }
  
  interface Node {
    appendChild(node: Node): Node;
    remove(): void;
  }
  
  interface Element {
    closest(selectors: string): Element | null;
  }
  
  interface EventTarget {
    addEventListener(type: string, listener: EventListener): void;
    removeEventListener(type: string, listener: EventListener): void;
    dispatchEvent(event: Event): boolean;
  }
  
  interface Document extends EventTarget {
    body: HTMLBodyElement;
    createElement(tagName: string): HTMLElement;
    documentElement: HTMLElement;
    getElementById(elementId: string): HTMLElement | null;
  }
  
  interface HTMLElement extends Element, EventTarget, Node {
    classList: DOMTokenList;
    hasAttribute(name: string): boolean;
    tagName: string;
    focus(): void;
    blur(): void;
    scrollIntoView(options?: ScrollIntoViewOptions): void;
    setAttribute(name: string, value: string): void;
  }
  
  interface HTMLBodyElement extends HTMLElement {
  }
  
  interface DOMTokenList {
    add(...tokens: string[]): void;
    remove(...tokens: string[]): void;
    toggle(token: string, force?: boolean): boolean;
  }
  
  interface Window extends EventTarget {
  }
  
  interface Event {
    target: EventTarget | null;
    bubbles: boolean;
  }
  
  interface ScrollIntoViewOptions {
    behavior?: 'auto' | 'smooth';
    block?: 'start' | 'center' | 'end' | 'nearest';
  }
  
  const document: Document;
  const window: Window;
  
  var Event: {
    new(type: string, eventInitDict?: EventInit): Event;
    prototype: Event;
  };
}

const Header = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToggleOn, setIsToggleOn] = useState(true);
  const [showLogo, setShowLogo] = useState(false);
  const [showText, setShowText] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [logoKey, setLogoKey] = useState(0);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isClient, setIsClient] = useState(false);

  const pathname = usePathname();
  const isAccessibilityPage = pathname === "/Accessibility";
  const isUXPage = pathname === "/UX" || pathname === "/ux";
  const isArtPage = pathname === "/Art" || pathname === "/art";

  // Set client-side flag
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Initialize dark mode - only on client side
  useEffect(() => {
    if (!isClient) return;

    const savedDarkMode = localStorage.getItem("darkMode");

    if (savedDarkMode === null) {
      document.body.classList.add("dark-mode");
      setIsToggleOn(true);
      setIsDarkMode(true);
      localStorage.setItem("darkMode", "true");
    } else if (savedDarkMode === "true") {
      document.body.classList.add("dark-mode");
      setIsToggleOn(true);
      setIsDarkMode(true);
    } else {
      document.body.classList.remove("dark-mode");
      setIsToggleOn(false);
      setIsDarkMode(false);
    }
  }, [isClient]);

  // Logo animation timer
  useEffect(() => {
    const logoTimer = setTimeout(() => {
      setShowLogo(true);
    }, 100);

    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 3000);

    const fadeOutTimer = setTimeout(() => {
      setFadeOut(true);
    }, 14000);

    const reloadTimer = setTimeout(() => {
      setShowLogo(false);
      setShowText(false);
      setFadeOut(false);
      setLogoKey((prev) => prev + 1);

      setTimeout(() => {
        setShowLogo(true);
        setTimeout(() => {
          setShowText(true);
        }, 3000);
      }, 100);
    }, 15000);

    return () => {
      clearTimeout(logoTimer);
      clearTimeout(textTimer);
      clearTimeout(fadeOutTimer);
      clearTimeout(reloadTimer);
    };
  }, [logoKey]);

  // Menu body class management
  useEffect(() => {
    if (!isClient) return;

    if (isMenuOpen) {
      (document.body as any).classList.add("menu-open");
    } else {
      (document.body as any).classList.remove("menu-open");
    }

    return () => {
      (document.body as any).classList.remove("menu-open");
    };
  }, [isMenuOpen, isClient]);

  // Dark mode toggle - UPDATED WITH EVENT DISPATCH
  const handleToggle = () => {
    if (!isClient) return;

    const newToggleState = !isToggleOn;
    setIsToggleOn(newToggleState);
    setIsDarkMode(newToggleState);

    if (newToggleState) {
      (document.body as any).classList.add("dark-mode");
      localStorage.setItem("darkMode", "true");
    } else {
      (document.body as any).classList.remove("dark-mode");
      localStorage.setItem("darkMode", "false");
    }

    // Dispatch custom event to notify other components
    window.dispatchEvent(new Event("darkModeChanged"));
  };

  // Handle keyboard activation for the toggle
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleToggle();
    }
  };

  // Manage dark mode based on route
  useEffect(() => {
    if (!isClient) return;

    if (isAccessibilityPage) {
      (document.body as any).classList.add("dark-mode");
      setIsDarkMode(true);
    } else {
      const savedDarkMode = localStorage.getItem("darkMode");
      if (savedDarkMode === "false" && !isToggleOn) {
        (document.body as any).classList.remove("dark-mode");
        setIsDarkMode(false);
      } else {
        (document.body as any).classList.add("dark-mode");
        setIsDarkMode(true);
      }
    }
  }, [pathname, isAccessibilityPage, isToggleOn, isClient]);

  // Apply dark mode styles to body and root elements
  useEffect(() => {
    if (!isClient) return;

    const applyDarkModeStyles = () => {
      // Apply styles to body
      if (isDarkMode) {
        (document.body as any).classList.add(styles.darkModeBody);

        // Create or update the background element
        let bgElement = (document as any).getElementById("dark-mode-bg");
        if (!bgElement) {
          bgElement = document.createElement("div");
          (bgElement as any).id = "dark-mode-bg";
          (bgElement as any).className = styles.darkModeBackground;
          (document.body as any).appendChild(bgElement);
        }
      } else {
        (document.body as any).classList.remove(styles.darkModeBody);

        // Remove background element
        const bgElement = (document as any).getElementById("dark-mode-bg");
        if (bgElement) {
          bgElement.remove();
        }
      }

      // Apply to html and root
      (document.documentElement as any).classList.toggle(styles.htmlRoot, true);
      const root = (document as any).getElementById("root");
      if (root) {
        (root as any).classList.toggle(styles.rootContainer, true);
      }
    };

    applyDarkModeStyles();
  }, [isDarkMode, isClient]);

  // Click handler for dark mode elements
  useEffect(() => {
    if (!isClient) return;

    const handleClick = (event: MouseEvent) => {
      if (isDarkMode) {
        const target = event.target as HTMLElement;
        const clickableElements = [
          "BUTTON",
          "A",
          "INPUT",
          "SELECT",
          "TEXTAREA",
        ];
        const hasClickableRole =
          target.hasAttribute("onclick") ||
          target.hasAttribute("role") ||
          target.closest("button") !== null ||
          target.closest("a") !== null ||
          target.closest('[role="button"]') !== null;

        if (clickableElements.includes(target.tagName) || hasClickableRole) {
          (target as any).classList.add("clicked");
        }
      }
    };

    (document as any).addEventListener("click", handleClick);
    return () => (document as any).removeEventListener("click", handleClick);
  }, [isDarkMode, isClient]);

  // Close menu when clicking outside
  useEffect(() => {
    if (!isClient) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (
        isMenuOpen &&
        !target.closest(`.${styles.topMenu}`) &&
        !target.closest(`.${styles.hamburger}`)
      ) {
        setIsMenuOpen(false);
      }
    };

    (document as any).addEventListener("click", handleClickOutside);
    return () => (document as any).removeEventListener("click", handleClickOutside);
  }, [isMenuOpen, isClient]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Enhanced skip link handler to ensure smooth scrolling
  const handleSkipLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Hide the skip link by blurring it
    const target = e.currentTarget as HTMLAnchorElement;
    (target as any).blur();

    // For Art page, skip to footer
    if (isArtPage) {
      const footerSection = (document as any).getElementById("footer-section");
      if (footerSection) {
        // Scroll to footer
        footerSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Focus on the footer section to trigger the glow effect
        setTimeout(() => {
          (footerSection as any).focus();

          // Manually trigger focus event to ensure Footer's focus handler runs
          const focusEvent = new Event("focus", { bubbles: true });
          footerSection.dispatchEvent(focusEvent);
        }, 500); // Wait for scroll to complete
      }
    } else if (isAccessibilityPage) {
      const dataSourcesElement = (document as any).getElementById("sources-heading");
      if (dataSourcesElement) {
        dataSourcesElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        // Focus on the data sources button
        (dataSourcesElement as any).focus();
      }
    } else if (pathname === "/") {
      // For home page, skip to testimonials section
      const testimonialsElement = (document as any).getElementById(
        "testimonials-heading"
      );
      if (testimonialsElement) {
        // Get the parent section element for better focus
        const testimonialsSection = testimonialsElement.closest("section");
        if (testimonialsSection) {
          testimonialsSection.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
          // Focus on the testimonials heading for screen readers
          (testimonialsElement as any).focus();
        }
      }
    } else if (isUXPage) {
      // For UX page, skip to SliderUXFramework instead of gallery
      const sliderUXElement = (document as any).getElementById("slider-ux-framework");
      if (sliderUXElement) {
        sliderUXElement.scrollIntoView({ behavior: "smooth", block: "start" });
        // Small delay to ensure scroll completes before focusing
        setTimeout(() => {
          // Make the element focusable
          sliderUXElement.setAttribute("tabindex", "-1");
          (sliderUXElement as any).focus();

          // Trigger a focus event to ensure our handler runs
          const focusEvent = new Event("focus", { bubbles: true });
          sliderUXElement.dispatchEvent(focusEvent);
        }, 500);
      }
    } else {
      // For other pages, skip to main content
      const mainElement = (document as any).getElementById("main");
      if (mainElement) {
        mainElement.scrollIntoView({ behavior: "smooth", block: "start" });
        (mainElement as any).focus();
      }
    }
  };

  // Determine skip link text based on page
  const getSkipLinkText = () => {
    if (isArtPage) {
      return "Skip to footer";
    }
    if (isAccessibilityPage) {
      return "Skip to data sources";
    }
    if (pathname === "/") {
      return "Skip to testimonials";
    }
    if (isUXPage) {
      return "Skip to UX framework";
    }
    return "Skip to main content";
  };

  // Determine skip link href based on page
  const getSkipLinkHref = () => {
    if (isArtPage) {
      return "#footer-section";
    }
    if (isAccessibilityPage) {
      return "#sources-heading";
    }
    if (pathname === "/") {
      return "#testimonials-heading";
    }
    if (isUXPage) {
      return "#slider-ux-framework";
    }
    return "#main";
  };

  return (
    <>
      {/* WCAG FIXES: Added skip navigation link with enhanced handler */}
      <a
        href={getSkipLinkHref()}
        className={styles.skipContent}
        onClick={handleSkipLink}
      >
        {getSkipLinkText()}
      </a>

      <div
        className={`${styles.menuOverlay} ${isMenuOpen ? styles.active : ""} ${
          isDarkMode ? styles.darkMode : ""
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      <header className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.logosContainer}>
            <div className={logoStyles.logoAnimationContainer}>
              <SiteLogos
                key={logoKey}
                className={`${logoStyles.logoSvg} ${
                  showLogo ? logoStyles.logoVisible : ""
                } ${fadeOut ? logoStyles.logoFadingOut : ""}`}
                isDarkMode={isDarkMode}
              />
              <span
                className={`${logoStyles.logoText} ${styles.logoText} ${
                  isDarkMode ? styles.darkMode : ""
                } ${showText ? logoStyles.logoVisible : ""} ${
                  fadeOut ? logoStyles.textFadingOut : ""
                }`}
              >
                MOURAD PORTFOLIO
              </span>
            </div>
          </div>
        </div>

        <nav
          className={`${styles.topMenu} ${isMenuOpen ? styles.active : ""} ${
            isDarkMode ? styles.darkMode : ""
          }`}
          role="navigation"
          aria-label="Main navigation"
        >
          <Link
            href="/"
            className={`${styles.menuItem} ${
              pathname === "/" ? styles.active : ""
            } ${isDarkMode ? styles.darkMode : ""}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/Branding"
            className={`${styles.menuItem} ${
              pathname === "/Branding" ? styles.active : ""
            } ${isDarkMode ? styles.darkMode : ""}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Branding
          </Link>
          <Link
            href="/UX"
            className={`${styles.menuItem} ${
              pathname === "/UX" ? styles.active : ""
            } ${isDarkMode ? styles.darkMode : ""}`}
            onClick={() => setIsMenuOpen(false)}
          >
            UX
          </Link>
          <Link
            href="/Accessibility"
            className={`${styles.menuItem} ${
              pathname === "/Accessibility" ? styles.active : ""
            } ${isDarkMode ? styles.darkMode : ""}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Accessibility
          </Link>
          <Link
            href="/Art"
            className={`${styles.menuItem} ${
              pathname === "/Art" ? styles.active : ""
            } ${isDarkMode ? styles.darkMode : ""}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Art
          </Link>
        </nav>

        {/* WCAG FIXES: Added aria-label for hamburger menu - CRITICAL WCAG FIX */}
        <button
          className={`${styles.hamburger} ${isDarkMode ? styles.darkMode : ""}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          ☰
        </button>

        <div
          className={styles.toggleContainer}
          style={{ visibility: isAccessibilityPage ? "hidden" : "visible" }}
        >
          {/* WCAG FIXES: Using button for simpler focus management */}
          <button
            className={`${styles.toggleButton} ${
              isDarkMode ? styles.darkMode : ""
            }`}
            onClick={handleToggle}
            onKeyDown={handleKeyDown}
            aria-label="Toggle dark mode"
            aria-checked={isToggleOn}
            role="switch"
          >
            <span className={styles.toggleCircle}></span>
          </button>
        </div>
      </header>
    </>
  );
};

export default Header;
