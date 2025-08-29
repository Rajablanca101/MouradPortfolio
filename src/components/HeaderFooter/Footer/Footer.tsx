"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import ContactForm from "./ContactForm";
import Image from "next/image";
import LogoButtom from "./LogoButtom.png";
import styles from "./Footer.module.css";
import SkipButton from "../../UI/SkipButton/SkipButton";

declare var document: Document;
declare var window: Window;

const Footer = (): JSX.Element => {
  const currentYear = new Date().getFullYear();
  const router = useRouter();
  const pathname = usePathname();
  const isMouseClickRef = useRef(false);
  const [showSkipLink, setShowSkipLink] = useState(false);

  // Match header logic for active states
  const isHomePage = pathname === "/";
  const isBrandingPage = pathname === "/Branding";
  const isUXPage = pathname === "/UX";
  const isAccessibilityPage = pathname === "/Accessibility";

  // WCAG FIXES: Focus management for skip link chain
  useEffect(() => {
    // Track mouse clicks globally
    const handleMouseDown = () => {
      isMouseClickRef.current = true;
      // Reset after a short delay
      setTimeout(() => {
        isMouseClickRef.current = false;
      }, 100);
    };

    // Add global mouse listener
    (document as any).addEventListener("mousedown", handleMouseDown);

    // Function to handle focus when arriving at footer section
    const handleFocus = (event: FocusEvent) => {
      console.log("Footer section focused");

      // Ignore focus from mouse clicks
      if (isMouseClickRef.current) {
        console.log("Focus from mouse click - ignoring");
        return;
      }

      // Check if navigation is happening from BannerElephant - don't interfere
      if ((window as any).navigatingFromElephant) {
        console.log("Navigation from BannerElephant in progress - not focusing footer skip link");
        return;
      }

      // Check if we came from the data sources skip link
      const fromDataSources =
        ((event as any).relatedTarget as any)?.id === "data-sources-skip-link";

      if (fromDataSources) {
        console.log("Arrived from data sources - staying at footer");
        // Just add the glow effect but don't move focus
        const footerSection = (document as any).getElementById(
          "footer-section"
        );
        if (footerSection) {
          (footerSection as any).classList.add(styles.maintainGlow);

          // Remove the glow after 2 seconds
          setTimeout(() => {
            (footerSection as any).classList.remove(styles.maintainGlow);
          }, 2000);
        }
        return; // Don't proceed with automatic focus movement
      }

      // Original behavior for other navigation paths
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        const footerSection = (document as any).getElementById(
          "footer-section"
        );
        if (footerSection) {
          // Add the maintain glow class to keep the glow visible on the footer
          (footerSection as any).classList.add(styles.maintainGlow);

          // Focus the skip link after a short delay
          setTimeout(() => {
            const skipLink = (document as any).getElementById(
              "footer-skip-link"
            );
            if (skipLink) {
              console.log("Focusing footer skip link");
              (skipLink as any).focus();
            }

            // Remove the glow class after the skip link is focused
            setTimeout(() => {
              if (footerSection) {
                (footerSection as any).classList.remove(styles.maintainGlow);
              }
            }, 2000); // Keep glow for 2 seconds after skip link is focused
          }, 1500); // Wait 1.5 seconds before moving focus to skip link
        }
      }, 100);
    };

    // Listen for focus on the footer section
    const footerSection = (document as any).getElementById("footer-section");
    if (footerSection) {
      (footerSection as any).addEventListener("focus", handleFocus);

      // Also check if we just arrived here
      if ((document as any).activeElement === footerSection) {
        handleFocus({ relatedTarget: null } as any);
      }
    }

    return () => {
      (document as any).removeEventListener("mousedown", handleMouseDown);
      if (footerSection) {
        (footerSection as any).removeEventListener("focus", handleFocus);
      }
    };
  }, []);

  const handleMainLinkClick = (
    path: string,
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    // Navigate to the path
    router.push(path);
    // Ensure scroll to top after navigation
    setTimeout(() => {
      (window as any).scrollTo(0, 0);
    }, 0);
  };

  // Handle submenu link clicks with hash navigation
  const handleSubmenuLinkClick = (
    path: string,
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    e.preventDefault();
    const [pathname, hash] = path.split("#");

    // Check if we're already on the target page
    const currentPath = (window as any).location.pathname;

    if (currentPath === pathname) {
      // If we're already on the page, just scroll to the element
      if (hash) {
        const element = (document as any).getElementById(hash);
        if (element) {
          (element as any).scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    } else {
      // If we're navigating to a different page, add the hash to the URL
      // and let the target page handle the scrolling
      router.push(`${pathname}#${hash}`);
    }
  };

  // Handle skip to contact form - updated to match Header style
  const handleSkipToContactForm = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Hide the skip link by blurring it
    (e.target as any).blur();

    // First scroll to the contact form
    const contactForm = (document as any).getElementById(
      "contact-form-section"
    );
    if (contactForm) {
      contactForm.scrollIntoView({ behavior: "smooth" });

      // After scrolling, focus the contact form section to trigger its glow effect
      setTimeout(() => {
        // Focus the contact form section itself
        (contactForm as any).focus();

        // The ContactForm component will handle the glow effect through its focus event listener
        // Then focus on the skip to top link after a delay
        setTimeout(() => {
          const skipToTopLink = (document as any).getElementById(
            "skip-to-top-link"
          );
          if (skipToTopLink) {
            (skipToTopLink as any).focus();
          }
        }, 1500); // Wait for ContactForm to show its glow
      }, 500); // Delay to allow smooth scroll to complete
    }
  };

  // Skip link visibility management
  const handleFooterFocus = (): void => {
    setShowSkipLink(true);
  };

  const handleFooterBlur = (): void => {
    setTimeout(() => {
      // Hide skip link if focus moved away from the footer
      const footerElement = document.getElementById("footer-section");
      if (!footerElement?.contains(document.activeElement)) {
        setShowSkipLink(false);
      }
    }, 100);
  };

  const handleFooterClick = (): void => {
    setShowSkipLink(false);
  };

  // Skip navigation handler to ContactForm
  const handleSkipToContactFormNew = (e: React.MouseEvent<HTMLAnchorElement>): void => {
    e.preventDefault();
    e.stopPropagation();
    
    const contactFormSection = document.getElementById("contact-form-section");
    
    if (contactFormSection) {
      // Ensure the element is focusable
      contactFormSection.setAttribute("tabindex", "-1");
      
      // Scroll to the element first
      contactFormSection.scrollIntoView({ behavior: "smooth", block: "start" });
      
      // Focus after a short delay to ensure scroll completes
      setTimeout(() => {
        contactFormSection.focus();
        
        // Apply glow effect if available
        contactFormSection.classList.add("accessibilityFocusVisible");
        
        // Remove glow after animation
        setTimeout(() => {
          contactFormSection.classList.remove("accessibilityFocusVisible");
        }, 1300);
      }, 500);
    }
    
    // Hide the skip link after use
    setShowSkipLink(false);
  };

  return (
    // WCAG FIXES: CRITICAL WCAG FIX - Added proper landmark role and aria-label for screen readers
    // ADDED id="footer-section" and tabIndex={-1} for skip link navigation
    <footer
      id="footer-section"
      tabIndex={0}
      className={styles.footer}
      role="contentinfo"
      aria-label="Site footer"
      onFocus={handleFooterFocus}
      onBlur={handleFooterBlur}
      onClick={handleFooterClick}
    >
      {/* Skip link - appears when Footer is focused */}
      {showSkipLink && (
        <SkipButton
          href="#contact-form-section"
          id="footer-skip-link"
          onClick={handleSkipToContactFormNew}
        >
          Skip to contact form
        </SkipButton>
      )}

      <div className={styles.footerContent}>
        <div className={styles.logo}>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mourad Portfolio"
          >
            <Image
              src={LogoButtom}
              alt="Mourad Portfolio Logo"
              className={styles.logoImage}
              width={80}
              height={27}
              priority
            />
          </a>
        </div>

        {/* WCAG FIXES: CRITICAL WCAG FIX - Added navigation landmark and proper aria-label */}
        <nav className={styles.footerCenter} aria-label="Footer navigation">
          <div className={styles.footerMenuGrid}>
            <div className={styles.footerMenuColumn}>
              {/* WCAG FIXES: CRITICAL WCAG FIX - Changed h4 to h2 for proper heading hierarchy and added aria-label */}
              <h2 className={styles.footerMenuTitle}>
                <Link
                  href="/"
                  onClick={(e) => handleMainLinkClick("/", e)}
                  aria-label="Navigate to Home page"
                  className={isHomePage ? styles.activeLink : ""}
                >
                  Home
                </Link>
              </h2>
              <ul className={styles.footerSubmenu}>
                <li>
                  <Link
                    href="/#text-box"
                    onClick={(e) => handleSubmenuLinkClick("/#text-box", e)}
                  >
                    About me
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#skill-apps"
                    onClick={(e) => handleSubmenuLinkClick("/#two-comp", e)}
                  >
                    Skills
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#testimonials"
                    onClick={(e) => handleSubmenuLinkClick("/#testimonials", e)}
                  >
                    Testimonials
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.footerMenuColumn}>
              {/* WCAG FIXES: CRITICAL WCAG FIX - Changed h4 to h2 for proper heading hierarchy and added aria-label */}
              <h2 className={styles.footerMenuTitle}>
                <Link
                  href="/Branding"
                  onClick={(e) => handleMainLinkClick("/Branding", e)}
                  aria-label="Navigate to Branding page"
                  className={isBrandingPage ? styles.activeLink : ""}
                >
                  Branding
                </Link>
              </h2>
              <ul className={styles.footerSubmenu}>
                <li>
                  <Link
                    href="/Branding#svg-branding"
                    onClick={(e) =>
                      handleSubmenuLinkClick("/Branding#svg-branding", e)
                    }
                  >
                    Branding Process
                  </Link>
                </li>
                <li>
                  <Link
                    href="/Branding#swipping-cards"
                    onClick={(e) =>
                      handleSubmenuLinkClick("/Branding#swipping-cards", e)
                    }
                  >
                    Collections
                  </Link>
                </li>
                <li>
                  <Link
                    href="/Branding#video-section"
                    onClick={(e) =>
                      handleSubmenuLinkClick("/Branding#video-section", e)
                    }
                  >
                    Video
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.footerMenuColumn}>
              {/* WCAG FIXES: CRITICAL WCAG FIX - Changed h4 to h2 for proper heading hierarchy and added aria-label */}
              <h2 className={styles.footerMenuTitle}>
                <Link
                  href="/UX"
                  onClick={(e) => handleMainLinkClick("/UX", e)}
                  aria-label="Navigate to UX page"
                  className={isUXPage ? styles.activeLink : ""}
                >
                  UX
                </Link>
              </h2>
              <ul className={styles.footerSubmenu}>
                <li>
                  <Link
                    href="/UX#gallery"
                    onClick={(e) => handleSubmenuLinkClick("/UX#gallery", e)}
                  >
                    Case Study
                  </Link>
                </li>
                <li>
                  <Link
                    href="/UX#slider-phone-right"
                    onClick={(e) =>
                      handleSubmenuLinkClick("/UX#slider-phone-right", e)
                    }
                  >
                    Prototype
                  </Link>
                </li>
                <li>
                  <Link
                    href="/UX#ux-analytics"
                    onClick={(e) =>
                      handleSubmenuLinkClick("/UX#ux-analytics", e)
                    }
                  >
                    UX Fun Facts
                  </Link>
                </li>
              </ul>
            </div>

            <div className={styles.footerMenuColumn}>
              {/* WCAG FIXES: CRITICAL WCAG FIX - Changed h4 to h2 for proper heading hierarchy and added aria-label */}
              <h2 className={styles.footerMenuTitle}>
                <Link
                  href="/Accessibility"
                  onClick={(e) => handleMainLinkClick("/Accessibility", e)}
                  aria-label="Navigate to Accessibility page"
                  className={isAccessibilityPage ? styles.activeLink : ""}
                >
                  Accessibility
                </Link>
              </h2>
              <ul className={styles.footerSubmenu}>
                <li>
                  <Link
                    href="/Accessibility#banner-elephant"
                    onClick={(e) =>
                      handleSubmenuLinkClick(
                        "/Accessibility#banner-elephant",
                        e
                      )
                    }
                  >
                    Structure
                  </Link>
                </li>
                <li>
                  <Link
                    href="/Accessibility#three-boxes"
                    onClick={(e) =>
                      handleSubmenuLinkClick("/Accessibility#three-boxes", e)
                    }
                  >
                    Certification
                  </Link>
                </li>
                <li>
                  <Link
                    href="/Accessibility#accessibility-standards"
                    onClick={(e) =>
                      handleSubmenuLinkClick(
                        "/Accessibility#accessibility-standards",
                        e
                      )
                    }
                  >
                    Standards
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* WCAG FIXES: CRITICAL WCAG FIX - Added section landmark and aria-label for contact form area */}
        <section
          className={styles.footerRight}
          aria-label="Contact information"
        >
          <ContactForm />
        </section>
      </div>

      <div className={styles.footerBottom}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <span className={styles.designedBy}>
            Content and Design by Mourad - {currentYear}
          </span>
          <span className={styles.designedBy}>Next.js - Vibe Coded</span>
        </div>
      </div>

      {/* Anchor point for skip link */}
      <div id="after-footer"></div>
    </footer>
  );
};

export default Footer;
