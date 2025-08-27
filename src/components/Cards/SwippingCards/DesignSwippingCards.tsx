import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X, Hand } from "lucide-react";
import { useDarkMode } from "../../Hooks/useDarkMode";
import DesignCard from "./SwippingCards";
import { designData } from "./SwippingCardsData";

declare var document: Document;
declare var window: Window;

// Import all CSS modules
import generalStyles from "./general.module.css";
import headerStyles from "./header.module.css";
import tabsStyles from "./tabs.module.css";
import cardsStyles from "./cards.module.css";
import searchStyles from "./search.module.css";

// Combine all styles into one object for easier access
const styles = {
  ...generalStyles,
  ...headerStyles,
  ...tabsStyles,
  ...cardsStyles,
  ...searchStyles
};

// COLOR CONFIGURATIONS
const darkModeColors = {
  mainTitle: "#97a7ff",
  mainSubtitle: "#d0d0d0",
  searchTitle: "#c1c1c1",
  tabButton: "#a5a5a5",
  tabButtonActive: "#ffffff",
  designName: "#dadada",
  searchInput: "#a0a0a0",
  searchPlaceholder: "#9c9c9c",
  resultsCount: "#b0b0b0",
  noResults: "#888",
  noResultsMessage: "#999",
  noResultsMessageFirst: "#bbb",
  navArrowSvg: "#979af4",
  favoritesIcon: "#becafc",
  favoritesIconUnfavorited: "#becafc",
  favoritesCount: "#becafc",
};

const lightModeColors = {
  mainTitle: "#6276cc",
  mainSubtitle: "#2a2a2a",
  searchTitle: "#2a2a2a",
  tabButton: "#2a2a2a",
  tabButtonActive: "#314ce2",
  designName: "#2a2a2a",
  searchInput: "#2a2a2a",
  searchPlaceholder: "#666",
  resultsCount: "#2a2a2a",
  noResults: "#666",
  noResultsMessage: "#2a2a2a",
  noResultsMessageFirst: "#2a2a2a",
  navArrowSvg: "#9899f8",
  favoritesIcon: "#314ce2",
  favoritesIconUnfavorited: "#314ce2",
  favoritesCount: "#314ce2",
};

const DesignCardSlider = () => {
  const isDarkMode = useDarkMode();
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState("Print");
  const [favorites, setFavorites] = useState(new Set());
  const [favoriteCounts, setFavoriteCounts] = useState({});
  const [enlargedImage, setEnlargedImage] = useState<string | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSwipeIndicator, setShowSwipeIndicator] = useState(true);
  const [isLoadingFavorites, setIsLoadingFavorites] = useState(true);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  // WCAG FIXES: Added refs for focus management and live region
  const searchInputRef = useRef<HTMLInputElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const appContainerRef = useRef<HTMLDivElement>(null);
  const skipLinkRef = useRef<HTMLAnchorElement>(null);
  
  // Handle client-side mounting
  useEffect(() => {
    setMounted(true);
  }, []);

  // Load favorites from API on component mount
  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const response = await fetch('/api/favorites', {
          credentials: 'include', // Important for cookies
        });
        if (response.ok) {
          const data = await response.json();
          const loadedFavorites = data.favorites || {};
          
          // Convert string keys to match the design ID format
          const favoritedDesigns = new Set<string>();
          const counts: Record<string, number> = {};
          
          Object.entries(loadedFavorites).forEach(([id, count]) => {
            if (typeof count === 'number' && count > 0) {
              favoritedDesigns.add(id);
              counts[id] = count;
            }
          });
          
          setFavorites(favoritedDesigns);
          setFavoriteCounts(counts);
        }
      } catch (error) {
        console.error('Error loading favorites:', error);
      } finally {
        setIsLoadingFavorites(false);
      }
    };
    
    loadFavorites();
  }, []);
  
  // Add a new effect to handle search input changes
  useEffect(() => {
    const handleInput = () => {
      if (searchInputRef.current) {
        const value = (searchInputRef.current as any)?.value || '';
        setSearchQuery(value);
      }
    };

    const inputElement = searchInputRef.current;
    if (inputElement) {
      (inputElement as any).addEventListener('input', handleInput);
      return () => {
        (inputElement as any).removeEventListener('input', handleInput);
      };
    }
  }, []);

  // Prevent focus on mouse click anywhere in the component
  useEffect(() => {
    // Remove tabIndex by default to prevent mouse focus
    if (appContainerRef.current) {
      (appContainerRef.current as any).removeAttribute('tabIndex');
    }

    const handleKeyDown = (e) => {
      // Restore tabIndex for keyboard navigation
      if (e.key === 'Tab' && appContainerRef.current) {
        (appContainerRef.current as any).setAttribute('tabIndex', '-1');
      }
    };

    const handleMouseDown = (e) => {
      // Remove tabIndex on any mouse interaction
      if (appContainerRef.current) {
        (appContainerRef.current as any).removeAttribute('tabIndex');
        (appContainerRef.current as any).blur();
        (appContainerRef.current as any).classList.remove(styles.maintainGlow);
        (appContainerRef.current as any).classList.remove(styles.forceShowGlow);
      }
    };

    // Add listeners
    (document as any).addEventListener('keydown', handleKeyDown, true);
    (document as any).addEventListener('mousedown', handleMouseDown, true);

    return () => {
      (document as any).removeEventListener('keydown', handleKeyDown, true);
      (document as any).removeEventListener('mousedown', handleMouseDown, true);
    };
  }, []);

  // WCAG FIXES: Focus management for skip links chain
  useEffect(() => {
    let isInitialLoad = true;
    
    // Function to handle focus when arriving at main via skip link
    const handleFocus = (e) => {
      // Ignore focus on initial page load
      if (isInitialLoad) {
        isInitialLoad = false;
        return;
      }
      
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        // Focus the container to show the glow effect
        if (appContainerRef.current) {
          // Temporarily add tabIndex for focus
          (appContainerRef.current as any).setAttribute('tabIndex', '-1');
          (appContainerRef.current as any).focus();
          // Add a class to maintain the glow effect
          (appContainerRef.current as any).classList.add(styles.maintainGlow);
        }
        // Then focus the skip link after a longer delay
        setTimeout(() => {
          const skipLink = (document as any).getElementById("swiping-cards-skip-link");
          if (skipLink) {
            // Make it focusable temporarily
            (skipLink as any).style.position = "static";
            (skipLink as any).style.left = "auto";
            (skipLink as any).focus();

            // After a short delay, hide it again unless it still has focus
            setTimeout(() => {
              if ((document as any).activeElement !== skipLink) {
                (skipLink as any).style.position = "absolute";
                (skipLink as any).style.left = "-9999px";
              }
            }, 3000);
          }
          // Remove the glow class after an even longer delay
          setTimeout(() => {
            if (appContainerRef.current) {
              (appContainerRef.current as any).classList.remove(styles.maintainGlow);
              // Remove tabIndex to prevent mouse focus
              (appContainerRef.current as any).removeAttribute('tabIndex');
            }
          }, 2000); // Keep glow for 2 more seconds after skip link is focused
        }, 1500); // Wait 1.5 seconds before moving focus to skip link
      }, 100);
    };

    // Listen for focus on the main element
    const mainElement = (document as any).getElementById("main");
    if (mainElement) {
      (mainElement as any).addEventListener("focus", handleFocus);
      
      // Set initial load to false after a short delay
      setTimeout(() => {
        isInitialLoad = false;
      }, 500);
    }

    return () => {
      if (mainElement) {
        (mainElement as any).removeEventListener("focus", handleFocus);
      }
    };
  }, []);

  // Separate effect to handle app container glow when main receives focus
  useEffect(() => {
    let isInitialLoad = true;
    
    const handleMainFocus = (e) => {
      // Ignore focus on initial page load
      if (isInitialLoad) {
        isInitialLoad = false;
        return;
      }
      
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        // Focus the app container to show the glow effect
        if (appContainerRef.current) {
          // Temporarily add tabIndex for focus
          (appContainerRef.current as any).setAttribute('tabIndex', '-1');
          (appContainerRef.current as any).focus();
          // Add both classes to ensure glow shows
          (appContainerRef.current as any).classList.add(styles.maintainGlow);
          (appContainerRef.current as any).classList.add(styles.forceShowGlow);
        }

        // Remove glow after delay
        setTimeout(() => {
          if (appContainerRef.current) {
            (appContainerRef.current as any).classList.remove(styles.maintainGlow);
            (appContainerRef.current as any).classList.remove(styles.forceShowGlow);
            // Remove tabIndex to prevent mouse focus
            (appContainerRef.current as any).removeAttribute('tabIndex');
          }
        }, 3500); // Keep glow visible for 3.5 seconds total
      }, 100);
    };

    const mainElement = (document as any).getElementById("main");
    if (mainElement) {
      (mainElement as any).addEventListener("focus", handleMainFocus);
      
      // Set initial load to false after a short delay
      setTimeout(() => {
        isInitialLoad = false;
      }, 500);
    }

    return () => {
      if (mainElement) {
        (mainElement as any).removeEventListener("focus", handleMainFocus);
      }
    };
  }, []);

  // Handle swipe indicator visibility
  useEffect(() => {
    if (window.innerWidth <= 480) {
      const hideTimer = setTimeout(() => {
        setShowSwipeIndicator(false);
      }, 2000);

      const showTimer = setTimeout(() => {
        setShowSwipeIndicator(true);
      }, 7000);

      return () => {
        clearTimeout(hideTimer);
        clearTimeout(showTimer);
      };
    }
  }, [activeTab]);

  // WCAG FIXES: Added focus management for modal
  useEffect(() => {
    if (enlargedImage) {
      previousFocusRef.current = (document as any).activeElement as HTMLElement;
      if (modalRef.current) {
        (modalRef.current as any).focus();
      }
      // Trap focus within modal
      (document.body as any).style.overflow = "hidden";
    } else {
      (document.body as any).style.overflow = "unset";
      // Return focus to previous element
      if (previousFocusRef.current) {
        (previousFocusRef.current as any).focus();
      }
    }
  }, [enlargedImage]);

  // WCAG FIXES: Added keyboard event handler for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (enlargedImage && e.key === "Escape") {
        setEnlargedImage(null);
      }
    };

    (document as any).addEventListener("keydown", handleKeyDown);
    return () => (document as any).removeEventListener("keydown", handleKeyDown);
  }, [enlargedImage]);

  const updateScrollButtons = () => {
    if (scrollContainerRef.current) {
      const element = scrollContainerRef.current as any;
      const { scrollLeft, scrollWidth, clientWidth } = element;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      (scrollContainerRef.current as any).scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      (scrollContainerRef.current as any).scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  };

  const toggleFavorite = async (designId: string) => {
    const wasFavorited = favorites.has(designId);
    const action = wasFavorited ? 'decrement' : 'increment';
    
    // Get the base count from the original data
    const getBaseCount = () => {
      const allDesigns = [...(designData.Print || []), ...(designData.logos || [])];
      const design = allDesigns.find(d => d.id.toString() === designId);
      return design?.favorites || 0;
    };
    
    const baseCount = getBaseCount();
    const currentUserCount = favoriteCounts[designId] || 0;
    
    // Optimistically update UI
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (wasFavorited) {
        newFavorites.delete(designId);
      } else {
        newFavorites.add(designId);
      }
      return newFavorites;
    });
    
    // Update count optimistically - this is the user's personal count, not the base count
    setFavoriteCounts((prevCounts) => {
      return {
        ...prevCounts,
        [designId]: wasFavorited ? Math.max(0, currentUserCount - 1) : currentUserCount + 1,
      };
    });
    
    // Make API call
    try {
      const response = await fetch('/api/favorites', {
        method: 'POST',
        credentials: 'include', // Important for cookies
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ designId, action }),
      });
      
      if (!response.ok) {
        // Revert on error
        setFavorites((prev) => {
          const newFavorites = new Set(prev);
          if (wasFavorited) {
            newFavorites.add(designId);
          } else {
            newFavorites.delete(designId);
          }
          return newFavorites;
        });
        
        setFavoriteCounts((prevCounts) => {
          return {
            ...prevCounts,
            [designId]: wasFavorited ? currentUserCount + 1 : Math.max(0, currentUserCount - 1),
          };
        });
      }
    } catch (error) {
      console.error('Error updating favorite:', error);
      // Revert on error
      setFavorites((prev) => {
        const newFavorites = new Set(prev);
        if (wasFavorited) {
          newFavorites.add(designId);
        } else {
          newFavorites.delete(designId);
        }
        return newFavorites;
      });
      
      setFavoriteCounts((prevCounts) => {
        return {
          ...prevCounts,
          [designId]: wasFavorited ? currentUserCount + 1 : Math.max(0, currentUserCount - 1),
        };
      });
    }
  };

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setSearchQuery(""); // Clear search when switching tabs
    if (scrollContainerRef.current) {
      (scrollContainerRef.current as any).scrollTo({ left: 0, behavior: "smooth" });
    }
    // Force update scroll buttons after tab change
    setTimeout(() => {
      updateScrollButtons();
    }, 100);
  };

  // FIXED: Get filtered designs with proper search logic
  const getFilteredDesigns = () => {
    let designs = designData[activeTab] || [];

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      designs = designs.filter((design) => {
        // Search in name
        const nameMatch =
          design.name && design.name.toLowerCase().includes(query);
        // Search in client (if client field exists)
        const clientMatch =
          design.client && design.client.toLowerCase().includes(query);
        // Search in tags
        const tagMatch =
          design.tags &&
          design.tags.some((tag) => tag.toLowerCase().includes(query));

        return nameMatch || clientMatch || tagMatch;
      });
    }

    return designs;
  };

  const currentDesigns = getFilteredDesigns();

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      (container as any).addEventListener("scroll", updateScrollButtons);
      updateScrollButtons();
      return () => {
        (container as any).removeEventListener("scroll", updateScrollButtons);
      };
    }
  }, [activeTab, searchQuery]); // Added searchQuery dependency

  // Dynamic style helpers for both light and dark mode
  const getStyle = (element) => {
    const colors = isDarkMode ? darkModeColors : lightModeColors;
    switch (element) {
      case "mainTitle":
        return { color: colors.mainTitle };
      case "mainSubtitle":
        return { color: colors.mainSubtitle };
      case "searchTitle":
        return { color: colors.searchTitle };
      case "tabButton":
        return { color: colors.tabButton };
      case "tabButtonActive":
        return { color: colors.tabButtonActive };
      case "searchInput":
        return { color: colors.searchInput };
      case "resultsCount":
        return { color: colors.resultsCount };
      case "noResults":
        return { color: colors.noResults };
      case "navArrow":
        return { color: colors.navArrowSvg };
      case "favoritesCount":
        return { color: colors.favoritesCount };
      case "favoritesIcon":
        return { color: colors.favoritesIcon, fill: colors.favoritesIcon };
      case "favoritesIconUnfavorited":
        return { color: colors.favoritesIconUnfavorited, fill: 'transparent' };
      default:
        return {};
    }
  };

  // Enhanced skip link handler for swiping cards
  const handleSwipingCardsSkip = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const gradientTextSection = (document as any).getElementById("gradient-animated-text");
    if (gradientTextSection) {
      gradientTextSection.scrollIntoView({ behavior: "smooth", block: "start" });
      (gradientTextSection as any).focus();

      // After focusing the section, focus the skip link inside it
      setTimeout(() => {
        const gradientSkipLink = (document as any).getElementById("gradient-text-skip-link");
        if (gradientSkipLink) {
          (gradientSkipLink as any).focus();
        }
      }, 300); // Give time for smooth scroll to complete
    }

    // Hide the skip link after use
    const skipTarget = e.target as unknown as HTMLElement;
    (skipTarget as any).style.position = "absolute";
    (skipTarget as any).style.left = "-9999px";
  };

  // Prevent hydration errors by not rendering until mounted
  if (!mounted) {
    return <div className={styles.appContainer}>Loading...</div>;
  }

  return (
    <div
      ref={appContainerRef}
      className={`${styles.appContainer} ${isDarkMode ? styles.darkMode : ""}`}
      role="region"
      aria-label="Design collections"
      onFocus={(e) => {
        // If somehow focused, check if it should be
        if (e.target === appContainerRef.current && !appContainerRef.current.hasAttribute('tabIndex')) {
          (appContainerRef.current as any).blur();
        }
      }}
      onBlur={() => {
        // Remove force glow classes when container loses focus
        if (appContainerRef.current) {
          (appContainerRef.current as any).classList.remove(styles.forceShowGlow);
          (appContainerRef.current as any).classList.remove(styles.maintainGlow);
        }
      }}
    >
      {/* Skip link for this component */}
      <a
        ref={skipLinkRef}
        href="#gradient-animated-text"
        className={styles.skipContent}
        id="swiping-cards-skip-link"
        onClick={handleSwipingCardsSkip}
        onBlur={(e) => {
          // Hide skip link when it loses focus
          const blurTarget = e.target as unknown as HTMLElement;
          (blurTarget as any).style.position = "absolute";
          (blurTarget as any).style.left = "-9999px";
        }}
      >
        Skip responsive design
      </a>
      {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper modal with focus management and ARIA attributes */}
      {enlargedImage && (
        <div
          className={styles.modalOverlay}
          onClick={() => setEnlargedImage(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          tabIndex={-1}
          ref={modalRef}
        >
          <div
            className={styles.modalImageWrapper}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.modalImageContainer}>
              <Image
                src={enlargedImage}
                alt="" // Decorative - modal context already described
                className={styles.modalImage}
                width={1200}
                height={800}
                quality={90}
                priority
                style={{
                  width: '100%',
                  height: 'auto',
                  objectFit: 'contain'
                }}
              />
            </div>
            <button
              onClick={() => setEnlargedImage(null)}
              className={styles.modalCloseButton}
              aria-label="Close enlarged image view"
            >
              <X size={24} color="white" />
            </button>
          </div>
        </div>
      )}

      {/* WCAG FIXES: CRITICAL WCAG FIX - Added main landmark and proper heading structure */}
      {/* CORRECTED: Added id="main" to the main element - THIS IS WHERE SKIP LINK JUMPS TO */}
      <main role="main" id="main" tabIndex={-1}>
        <header className={styles.headerSection}>
          <h1 className={styles.mainTitle} style={getStyle("mainTitle")}>
            My Collection
          </h1>
          <p className={styles.mainSubtitle} style={getStyle("mainSubtitle")}>
Explore my creative design collections across web, print, and branding projects that I’ve been working on (more to be added)          </p>

          {/* WCAG FIXES: CRITICAL WCAG FIX - Fixed tab IDs to match aria-labelledby references */}
          <nav role="navigation" aria-label="Design category navigation">
            <div className={styles.tabsContainer} role="tablist">
              <button
                onClick={() => handleTabChange("Print")}
                className={`${styles.tabButton} ${
                  activeTab === "Print" ? styles.active : ""
                }`}
                style={
                  activeTab === "Print"
                    ? getStyle("tabButtonActive")
                    : getStyle("tabButton")
                }
                role="tab"
                aria-selected={activeTab === "Print"}
                aria-controls="design-content"
                id="Print-tab"
              >
                Layouts
              </button>
              <button
                onClick={() => handleTabChange("logos")}
                className={`${styles.tabButton} ${
                  activeTab === "logos" ? styles.active : ""
                }`}
                style={
                  activeTab === "logos"
                    ? getStyle("tabButtonActive")
                    : getStyle("tabButton")
                }
                role="tab"
                aria-selected={activeTab === "logos"}
                aria-controls="design-content"
                id="logos-tab"
              >
                Logos
              </button>
            </div>
          </nav>
        </header>

        {/* WCAG FIXES: CRITICAL WCAG FIX - Fixed aria-labelledby to match actual tab IDs */}
        <section
          className={styles.sliderContainer}
          role="region"
          aria-label="Design gallery"
          id="design-content"
          aria-labelledby={`${activeTab}-tab`}
        >
          {/* WCAG FIXES: Added h2 for proper heading hierarchy */}

          {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper ARIA labels for navigation buttons */}
          {canScrollLeft && currentDesigns.length > 0 && (
            <button
              onClick={scrollLeft}
              className={`${styles.navArrow} ${styles.left}`}
              aria-label="Scroll to previous designs"
            >
              <ChevronLeft size={40} style={getStyle("navArrow")} />
            </button>
          )}

          {canScrollRight && currentDesigns.length > 0 && (
            <button
              onClick={scrollRight}
              className={`${styles.navArrow} ${styles.right}`}
              aria-label="Scroll to next designs"
            >
              <ChevronRight size={40} style={getStyle("navArrow")} />
            </button>
          )}

          {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper ARIA attributes for cards container */}
          <div
            ref={scrollContainerRef}
            className={styles.cardsContainer}
            role="list"
            aria-label={`${activeTab} designs`}
          >
            {isLoadingFavorites ? (
              <div className={styles.loadingMessage} role="status">
                Loading favorites...
              </div>
            ) : currentDesigns.length > 0 ? (
              currentDesigns.map((design) => {
                const designId = design.id.toString();
                const baseCount = design.favorites || 0;
                const userCount = favoriteCounts[designId] || 0;
                const totalCount = baseCount + userCount;
                
                return (
                  <DesignCard
                    key={design.id}
                    design={design}
                    onFavorite={() => toggleFavorite(designId)}
                    isFavorited={favorites.has(designId)}
                    onImageClick={setEnlargedImage}
                    favoriteCount={totalCount}
                    favoritesCountStyle={getStyle("favoritesCount")}
                    favoritesIconStyle={favorites.has(designId) ? getStyle("favoritesIcon") : getStyle("favoritesIconUnfavorited")}
                  />
                );
              })
            ) : (
              <div
                className={styles.noResultsMessage}
                role="status"
                style={{
                  color: isDarkMode ? darkModeColors.noResultsMessage : lightModeColors.noResultsMessage
                }}
              >
                <p
                  style={{
                    color: isDarkMode
                      ? darkModeColors.noResultsMessageFirst
                      : lightModeColors.noResultsMessageFirst
                  }}
                >
                  No designs found matching your search criteria.
                </p>
                <p>Try different keywords or browse all designs.</p>
              </div>
            )}
          </div>

          {/* Swipe Indicator for Mobile */}
          {showSwipeIndicator && (
            <div className={styles.swipeIndicatorOverlay} aria-hidden="true">
              <div className={styles.swipeHand}>
                <Hand size={32} />
              </div>
            </div>
          )}
        </section>

        {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper form structure and labels */}
        <section className={styles.searchSectionCompact}>
          <h2
            className={styles.searchTitleCompact}
            style={getStyle("searchTitle")}
          >
            Search Designs
          </h2>
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <div className={styles.searchInputContainerCompact}>
              <input
                id="design-search"
                ref={searchInputRef}
                type="search"
                placeholder="Search by design tags ( brochure, flyer...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery((e.target as any).value)}
                className={styles.searchInputCompact}
                style={getStyle("searchInput")}
                {...(searchQuery.trim() && {
                  "aria-describedby": "search-results-info",
                })}
              />
            </div>
          </form>

          {/* WCAG FIXES: CRITICAL WCAG FIX - Added live region for search results */}
          {searchQuery.trim() && (
            <div
              className={styles.searchResultsInfo}
              id="search-results-info"
              role="status"
              aria-live="polite"
            >
              <p
                className={styles.resultsCount}
                style={getStyle("resultsCount")}
              >
                {currentDesigns.length} design
                {currentDesigns.length !== 1 ? "s" : ""} found
                {currentDesigns.length === 0 && (
                  <span
                    className={styles.noResults}
                    style={getStyle("noResults")}
                  >
                    {" "}
                    - try different keywords
                  </span>
                )}
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className={styles.clearFiltersButton}
                aria-label="Clear search filters"
              >
                Clear search
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default DesignCardSlider;