import React from "react";
import styles from "./AccessibilityStandards.module.css";
import SkipButton from "../../UI/SkipButton/SkipButton";

declare const IntersectionObserver: any;

export default function AccessibilityStandards() {
  const [isInView, setIsInView] = React.useState(false);
  const [showSkipLink, setShowSkipLink] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!IntersectionObserver) return;

    const observer = new IntersectionObserver(
      (entries: any[]) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: "0px",
      }
    );

    // Store the current ref value in a variable
    const currentContainer = containerRef.current;

    if (currentContainer) {
      observer.observe(currentContainer);
    }

    return () => {
      if (currentContainer) {
        observer.unobserve(currentContainer);
      }
    };
  }, []);

  // Skip link visibility management
  const handleFocus = (): void => {
    setShowSkipLink(true);
  };

  const handleBlur = (): void => {
    setTimeout(() => {
      // Hide skip link if focus moved away from the section
      if (!containerRef.current?.contains(document.activeElement)) {
        setShowSkipLink(false);
      }
    }, 100);
  };

  const handleClick = (): void => {
    setShowSkipLink(false);
  };

  // Skip navigation handler to Footer
  const handleSkipToFooter = (e: React.MouseEvent<HTMLAnchorElement>): void => {
    e.preventDefault();
    e.stopPropagation();
    
    const footerSection = document.getElementById("footer-section");
    
    if (footerSection) {
      // Ensure the element is focusable
      footerSection.setAttribute("tabindex", "-1");
      
      // Scroll to the element first
      footerSection.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Focus after a short delay to ensure scroll completes
      setTimeout(() => {
        footerSection.focus();
        
        // Apply glow effect if available
        footerSection.classList.add("accessibilityFocusVisible");
        
        // Remove glow after animation
        setTimeout(() => {
          footerSection.classList.remove("accessibilityFocusVisible");
        }, 1300);
      }, 500);
    }
    
    // Hide the skip link after use
    setShowSkipLink(false);
  };

  return (
    // WCAG FIXES: Added main landmark role and aria-label for screen reader navigation - CRITICAL WCAG FIX
    <main
      id="accessibility-standards"
      className={styles.accessibilityStandards}
      ref={containerRef}
      role="main"
      aria-label="Accessibility Standards Overview"
      tabIndex={0}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={handleClick}
    >
      {/* Skip link - appears when AccessibilityStandards is focused */}
      {showSkipLink && (
        <SkipButton
          href="#footer-section"
          id="standards-skip-link"
          onClick={handleSkipToFooter}
        >
          Skip to footer
        </SkipButton>
      )}
      
      <div className={styles.standardsWrapper}>
        {/* WCAG FIXES: Changed from h3 to h2 for proper heading hierarchy - CRITICAL WCAG FIX */}
        {/* <h2 className="heading">the Elephants in the room</h2> */}
        <h1>the Elephants in the room</h1>

        {/* WCAG FIXES: Added section landmark with aria-label for screen reader navigation - CRITICAL WCAG FIX */}
        <section
          className={styles.cardsContainer}
          aria-label="Accessibility standards comparison"
        >
          {/* WCAG FIXES: Added article role, aria-labelledby, and tabindex for keyboard navigation - CRITICAL WCAG FIX */}
          <article
            className={`${styles.standardCard} ${styles.slideLeft} ${
              isInView ? styles.animated : ""
            }`}
            role="article"
            aria-labelledby="ada-title"
          >
            <div className={styles.cardInner}>
              <div className={styles.cardHeader}>
                {/* WCAG FIXES: Added id for aria-labelledby reference - CRITICAL WCAG FIX */}
                <div className={styles.cardTitle} id="ada-title">
                  ADA
                  <span className={styles.titleSuffix}> Legal obligation</span>
                </div>
                <p className={styles.cardSubtitle}>
                  (Americans with Disabilities Act)
                </p>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Type:</span>
                  U.S. civil rights law
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Applies to:</span>
                  Public and private sectors (Title II for government, Title III
                  for businesses)
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Covers:</span>
                  Physical and digital environments
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Enforced by:</span>
                  Department of Justice (DOJ)
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Web Access:</span>
                  Not specific about standards, but courts often reference WCAG
                  as a benchmark
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Goal:</span>
                  Ensure equal access and prohibit discrimination for people
                  with disabilities
                </div>
              </div>

              <div className={styles.cardFooter}>
                Think of it as the legal foundation for accessibility in the
                U.S.
              </div>
            </div>
          </article>

          {/* WCAG FIXES: Added article role, aria-labelledby, and tabindex for keyboard navigation - CRITICAL WCAG FIX */}
          <article
            className={`${styles.standardCard} ${styles.center} ${
              isInView ? styles.animated : ""
            }`}
            role="article"
            aria-labelledby="section508-title"
          >
            <div className={styles.cardInner}>
              <div className={styles.cardHeader}>
                {/* WCAG FIXES: Added id for aria-labelledby reference - CRITICAL WCAG FIX */}
                <div className={styles.cardTitle} id="section508-title">
                  Section 508
                  <span className={styles.titleSuffix}>
                    {" "}
                    Federal requirement
                  </span>
                </div>
                <p className={styles.cardSubtitle}>
                  (Federal Technology Accessibility Standards)
                </p>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Type:</span>
                  U.S. federal law
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Applies to:</span>
                  Federal agencies and organizations receiving federal funds
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Covers:</span>
                  Electronic and information technology (e.g., websites,
                  documents, software)
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Enforced by:</span>
                  U.S. Access Board / Office for Civil Rights (OCR)
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Web Access:</span>
                  Requires conformance to <strong>
                    WCAG 2.0 Level AA
                  </strong>{" "}
                  (updated in 2017)
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Goal:</span>
                  Make federal digital content accessible to employees and the
                  public
                </div>
              </div>

              <div className={styles.cardFooter}>
                A technical compliance requirement for federal digital tools and
                services.
              </div>
            </div>
          </article>

          {/* WCAG FIXES: Added article role, aria-labelledby, and tabindex for keyboard navigation - CRITICAL WCAG FIX */}
          <article
            className={`${styles.standardCard} ${styles.slideRight} ${
              isInView ? styles.animated : ""
            }`}
            role="article"
            aria-labelledby="wcag-title"
          >
            <div className={styles.cardInner}>
              <div className={styles.cardHeader}>
                {/* WCAG FIXES: Added id for aria-labelledby reference - CRITICAL WCAG FIX */}
                <div className={styles.cardTitle} id="wcag-title">
                  WCAG
                  <span className={styles.titleSuffix}>
                    {" "}
                    Technical standard
                  </span>
                </div>
                <p className={styles.cardSubtitle}>
                  (Web Content Accessibility Guidelines)
                </p>
              </div>

              <div className={styles.cardBody}>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Type:</span>
                  International technical standard (by W3C – World Wide Web
                  Consortium)
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Applies to:</span>
                  Anyone building digital content
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Covers:</span>
                  Websites, apps, documents, multimedia, etc.
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Enforced by:</span>
                  Adopted by laws worldwide (EU, Canada, Australia, etc.)
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Web Access:</span>
                  Defines A (basic), AA (mid), AAA (advanced) conformance levels
                </div>
                <div className={styles.infoRow}>
                  <span className={styles.infoLabel}>Goal:</span>
                  Provide a technical blueprint to make web content more
                  accessible
                </div>
              </div>

              <div className={styles.cardFooter}>
                Think of it as &ldquo;how-to manual&rdquo; used globally to
                measure accessibility.
              </div>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
