"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Header.module.css";
import logoStyles from "./SiteLogos.module.css";
import SiteLogos from "./SiteLogos";

const Header = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isToggleOn, setIsToggleOn] = useState(true);
  const [showLogo, setShowLogo] = useState(false);
  const [showText, setShowText] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isClient, setIsClient] = useState(false);

  const pathname = usePathname();
  const isAccessibilityPage = pathname === "/Accessibility";
  const isUXPage = pathname === "/UX" || pathname === "/ux";
  const isBrandingPage = pathname === "/Branding" || pathname === "/branding";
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

  // Logo animation timer - repeats every 20 seconds
  useEffect(() => {
    const runAnimation = () => {
      setShowLogo(true);
      
      const textTimer = setTimeout(() => {
        setShowText(true);
      }, 3000);

      const reloadTimer = setTimeout(() => {
        setShowLogo(false);
        setShowText(false);
        
        setTimeout(() => {
          runAnimation();
        }, 100);
      }, 20000);

      return () => {
        clearTimeout(textTimer);
        clearTimeout(reloadTimer);
      };
    };

    const logoTimer = setTimeout(() => {
      runAnimation();
    }, 100);

    return () => {
      clearTimeout(logoTimer);
    };
  }, []);

  // Menu body class management
  useEffect(() => {
    if (!isClient) return;

    if (isMenuOpen) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }

    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [isMenuOpen, isClient]);

  // Dark mode toggle - UPDATED WITH EVENT DISPATCH
  const handleToggle = () => {
    if (!isClient) return;

    const newToggleState = !isToggleOn;
    setIsToggleOn(newToggleState);
    setIsDarkMode(newToggleState);

    if (newToggleState) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("darkMode", "true");
    } else {
      document.body.classList.remove("dark-mode");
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
      document.body.classList.add("dark-mode");
      setIsDarkMode(true);
    } else {
      const savedDarkMode = localStorage.getItem("darkMode");
      if (savedDarkMode === "false" && !isToggleOn) {
        document.body.classList.remove("dark-mode");
        setIsDarkMode(false);
      } else {
        document.body.classList.add("dark-mode");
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
        document.body.classList.add(styles.darkModeBody);

        // Create or update the background element
        let bgElement = document.getElementById("dark-mode-bg");
        if (!bgElement) {
          bgElement = document.createElement("div");
          bgElement.id = "dark-mode-bg";
          bgElement.className = styles.darkModeBackground;
          document.body.appendChild(bgElement);
        }
      } else {
        document.body.classList.remove(styles.darkModeBody);

        // Remove background element
        const bgElement = document.getElementById("dark-mode-bg");
        if (bgElement) {
          bgElement.remove();
        }
      }

      // Apply to html and root
      document.documentElement.classList.toggle(styles.htmlRoot, true);
      const root = document.getElementById("root");
      if (root) {
        root.classList.toggle(styles.rootContainer, true);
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
          target.classList.add("clicked");
        }
      }
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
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

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [isMenuOpen, isClient]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  // Enhanced skip link handler to ensure smooth scrolling
  const handleSkipLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Hide the skip link by blurring it
    const target = e.currentTarget as HTMLAnchorElement;
    target.blur();

    // For Art page, skip to footer
    if (isArtPage) {
      const footerSection = document.getElementById("footer-section");
      if (footerSection) {
        // Scroll to footer
        footerSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        // Focus on the footer section to trigger the glow effect
        setTimeout(() => {
          footerSection.focus();

          // Manually trigger focus event to ensure Footer's focus handler runs
          const focusEvent = new Event("focus", { bubbles: true });
          footerSection.dispatchEvent(focusEvent);
        }, 500); // Wait for scroll to complete
      }
    } else if (isAccessibilityPage) {
      const bannerElephantSection = document.getElementById("banner-elephant");
      if (bannerElephantSection) {
        bannerElephantSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        
        setTimeout(() => {
          bannerElephantSection.setAttribute("tabindex", "-1");
          bannerElephantSection.focus();
          
          // Apply glow effect
          bannerElephantSection.classList.add("accessibilityFocusVisible");
          
          setTimeout(() => {
            bannerElephantSection.classList.remove("accessibilityFocusVisible");
          }, 1300);
        }, 500);
      }
    } else if (pathname === "/") {
      // For home page, skip to textbox-home-container
      const textBoxHomeElement = document.getElementById("textbox-home-container");
      if (textBoxHomeElement) {
        textBoxHomeElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        // Focus on the text box home for screen readers
        setTimeout(() => {
          textBoxHomeElement.focus();
        }, 100);
      }
    } else if (isBrandingPage) {
      // For Branding page, skip to TimelineBranding
      const timelineElement = document.getElementById("timeline-ux");
      if (timelineElement) {
        timelineElement.scrollIntoView({ behavior: "smooth", block: "start" });
        // Small delay to ensure scroll completes before focusing
        setTimeout(() => {
          // Make the element focusable
          timelineElement.setAttribute("tabindex", "-1");
          timelineElement.focus();

          // Trigger a focus event to ensure our handler runs
          const focusEvent = new Event("focus", { bubbles: true });
          timelineElement.dispatchEvent(focusEvent);
        }, 500);
      }
    } else if (isUXPage) {
      // For UX page, skip to Timeline
      const timelineElement = document.getElementById("timeline");
      if (timelineElement) {
        timelineElement.scrollIntoView({ behavior: "smooth", block: "start" });
        // Small delay to ensure scroll completes before focusing
        setTimeout(() => {
          // Make the element focusable
          timelineElement.setAttribute("tabindex", "-1");
          timelineElement.focus();

          // Trigger a focus event to ensure our handler runs
          const focusEvent = new Event("focus", { bubbles: true });
          timelineElement.dispatchEvent(focusEvent);
        }, 500);
      }
    } else {
      // For other pages, skip to main content
      const mainElement = document.getElementById("main");
      if (mainElement) {
        mainElement.scrollIntoView({ behavior: "smooth", block: "start" });
        mainElement.focus();
      }
    }
  };

  // Determine skip link text based on page
  const getSkipLinkText = () => {
    // Use client-side only to prevent hydration mismatch
    if (!isClient) {
      return "Skip to main content";
    }
    
    if (isArtPage) {
      return "Skip to footer";
    }
    if (isAccessibilityPage) {
      return "Skip to main content";
    }
    if (pathname === "/") {
      return "Skip to main content";
    }
    if (isBrandingPage) {
      return "Skip to main content";
    }
    if (isUXPage) {
      return "Skip to main content";
    }
    return "Skip to main content";
  };

  // Determine skip link href based on page
  const getSkipLinkHref = () => {
    // Use client-side only to prevent hydration mismatch
    if (!isClient) {
      return "#main";
    }
    
    if (isArtPage) {
      return "#footer-section";
    }
    if (isAccessibilityPage) {
      return "#banner-elephant";
    }
    if (pathname === "/") {
      return "#textbox-home-container";
    }
    if (isBrandingPage) {
      return "#timeline-ux";
    }
    if (isUXPage) {
      return "#timeline";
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
                className={`${logoStyles.logoSvg} ${
                  showLogo ? logoStyles.logoVisible : ""
                }`}
                isDarkMode={isDarkMode}
              />
              <span
                className={`${logoStyles.logoText} ${styles.logoText} ${
                  isDarkMode ? logoStyles.darkMode : ""
                } ${showText ? logoStyles.logoVisible : ""}`}
              >
                MOURAD VISUALS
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
          {/* <Link
            href="/Art"
            className={`${styles.menuItem} ${
              pathname === "/Art" ? styles.active : ""
            } ${isDarkMode ? styles.darkMode : ""}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Art
          </Link> */}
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
