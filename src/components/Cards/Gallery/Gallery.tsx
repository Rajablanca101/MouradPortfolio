import React, { useState, useEffect, useRef } from "react";
import oceaniaProcess from "./SliderOceaniaProcess/OceaniaProcess.json";
import PortfolioImages from "./PortfolioImages";
import GalleryGrid from "./GalleryGrid";
import { useDarkMode } from "../../Hooks/useDarkMode"; // Import the dark mode hook
import styles from "./Gallery.module.css";

declare var document: Document;
declare var window: Window;

interface SelectedItem {
  id: string | number;
  title?: string;
  image: string;
  alt?: string;
  description?: string;
  category: string;
}

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("User");
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);
  const [favorites, setFavorites] = useState<Set<string | number>>(new Set());
  const [showSkipLink, setShowSkipLink] = useState(false);
  const { isDarkMode } = useDarkMode(); // Use the dark mode hook
  const skipLinkRef = useRef<HTMLAnchorElement>(null);

  // Tab key skip link visibility management
  useEffect(() => {
    // Reset skip link visibility on page load/refresh
    setShowSkipLink(false);

    const handleKeyDown = (e: any) => {
      if (e.key === "Tab") {
        setShowSkipLink(true);
      }
    };

    const handleClick = () => {
      setShowSkipLink(false);
    };

    // Reset on page visibility change (tab switch, etc.)
    const handleVisibilityChange = () => {
      if ((document as any).visibilityState === "visible") {
        setShowSkipLink(false);
      }
    };

    // Reset on window focus (switching back to browser)
    const handleWindowFocus = () => {
      setShowSkipLink(false);
    };

    (document as any).addEventListener("keydown", handleKeyDown);
    (document as any).addEventListener("click", handleClick);
    (document as any).addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );
    (window as any).addEventListener("focus", handleWindowFocus);

    return () => {
      (document as any).removeEventListener("keydown", handleKeyDown);
      (document as any).removeEventListener("click", handleClick);
      (document as any).removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
      (window as any).removeEventListener("focus", handleWindowFocus);
    };
  }, []);

  // WCAG FIXES: Focus management for skip link chain
  useEffect(() => {
    // Function to handle focus when arriving at gallery section
    const handleFocus = () => {
      // Check if we've arrived here and should show focus
      const gallerySection = (document as any).getElementById(
        "gallery-section"
      );
      if (
        gallerySection &&
        (document as any).activeElement === gallerySection
      ) {
        // Add a class to trigger the focus glow effect
        (gallerySection as any).classList.add("focus-visible");

        // Focus the skip link after the glow animation
        setTimeout(() => {
          if (skipLinkRef.current) {
            (skipLinkRef.current as any).focus();
          }
          // Remove the class after focusing skip link
          setTimeout(() => {
            (gallerySection as any).classList.remove("focus-visible");
          }, 500);
        }, 800);
      }
    };

    // Listen for focus on the gallery section
    const gallerySection = (document as any).getElementById("gallery-section");
    if (gallerySection) {
      (gallerySection as any).addEventListener("focus", handleFocus);

      // Also check if we just arrived here
      if ((document as any).activeElement === gallerySection) {
        handleFocus();
      }
    }

    return () => {
      if (gallerySection) {
        (gallerySection as any).removeEventListener("focus", handleFocus);
      }
    };
  }, []);

  // Updated skip handler to focus section first, then skip link
  const handleSkipToRightPhone = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Hide the skip link by blurring it
    (e.target as any).blur();

    const sliderSection = (document as any).getElementById(
      "slider-phone-right"
    );
    if (sliderSection) {
      sliderSection.scrollIntoView({ behavior: "smooth", block: "start" });

      // Focus the slider section first to trigger the glow effect
      setTimeout(() => {
        // Make the section focusable and focus it
        sliderSection.setAttribute("tabindex", "-1");
        (sliderSection as any).focus();

        // Then focus the skip link after a short delay
        setTimeout(() => {
          const sliderSkipLink = (document as any).getElementById(
            "slider-right-skip-link"
          );
          if (sliderSkipLink) {
            (sliderSkipLink as any).focus();
          }
        }, 100);
      }, 500); // Delay to ensure smooth scroll completes
    }
  };

  const toggleFavorite = (id: string | number) => {
    setFavorites((prev) => {
      const updated = new Set(prev);
      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }
      return updated;
    });
  };

  // WCAG FIXES: Handle keyboard navigation for tab buttons
  const handleTabKeyDown = (event: any, tabName: string) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setActiveTab(tabName);
    }
  };

  return (
    <section
      id="gallery-section"
      tabIndex={-1}
      className={`${styles.Gallery} ${isDarkMode ? styles.darkMode : ""} ${
        styles.galleryFocusable
      }`}
    >
      {/* Skip link - hidden until Tab is pressed */}
      {showSkipLink && (
        <a
          ref={skipLinkRef}
          href="#slider-phone-right"
          className={styles.skipLink}
          id="gallery-skip-link"
          onClick={handleSkipToRightPhone}
        >
          Skip to Booking Prototype
        </a>
      )}

      {/* WCAG FIXES: Added proper heading structure and semantic navigation */}
      <h2 className={styles.srOnly}>Portfolio Gallery</h2>

      {/* CRITICAL WCAG FIX: Added proper ARIA navigation structure */}
      <nav
        className={styles.portfolioTabs}
        role="tablist"
        aria-label="Portfolio categories"
      >
        <button
          className={activeTab === "User" ? styles.active : ""}
          onClick={() => setActiveTab("User")}
          onKeyDown={(e) => handleTabKeyDown(e, "User")}
          role="tab"
          aria-selected={activeTab === "User"}
          aria-controls="portfolio-content"
          id="user-tab"
          tabIndex={activeTab === "User" ? 0 : -1}
        >
          User
        </button>
        <button
          className={activeTab === "Wireframe" ? styles.active : ""}
          onClick={() => setActiveTab("Wireframe")}
          onKeyDown={(e) => handleTabKeyDown(e, "Wireframe")}
          role="tab"
          aria-selected={activeTab === "Wireframe"}
          aria-controls="portfolio-content"
          id="wireframe-tab"
          tabIndex={activeTab === "Wireframe" ? 0 : -1}
        >
          Wireframe
        </button>
        <button
          className={activeTab === "Mockup" ? styles.active : ""}
          onClick={() => setActiveTab("Mockup")}
          onKeyDown={(e) => handleTabKeyDown(e, "Mockup")}
          role="tab"
          aria-selected={activeTab === "Mockup"}
          aria-controls="portfolio-content"
          id="mockup-tab"
          tabIndex={activeTab === "Mockup" ? 0 : -1}
        >
          Mockup
        </button>
      </nav>

      {/* CRITICAL WCAG FIX: Added ARIA live region for dynamic content updates */}
      <div aria-live="polite" aria-atomic="true" className={styles.srOnly}>
        {activeTab} portfolio items loaded
      </div>

      {/* CRITICAL WCAG FIX: Added proper tabpanel structure */}
      <div
        id="portfolio-content"
        role="tabpanel"
        aria-labelledby={`${activeTab.toLowerCase()}-tab`}
      >
        <GalleryGrid
          items={oceaniaProcess}
          activeTab={activeTab}
          favorites={favorites}
          toggleFavorite={toggleFavorite}
          onItemSelect={setSelectedItem}
          isDarkMode={isDarkMode} // Pass dark mode state to child component
        />
      </div>

      {selectedItem && (
        <PortfolioImages
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          isFavorite={favorites.has(selectedItem.id)}
          toggleFavorite={toggleFavorite}
          isDarkMode={isDarkMode} // Pass dark mode state to child component
        />
      )}
    </section>
  );
};

export default Gallery;
