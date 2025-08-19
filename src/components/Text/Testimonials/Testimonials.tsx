import React, { useState, useEffect, useRef, useCallback } from "react";
import {
  useAnimation,
  useControlledTimeout,
} from "../../../contexts/AnimationContext";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./Testimonials.module.css";

// Custom SVG icons
const ChevronLeft = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    // WCAG FIXES: CRITICAL WCAG FIX - Added aria-hidden to decorative SVG
    aria-hidden="true"
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const ChevronRight = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    // WCAG FIXES: CRITICAL WCAG FIX - Added aria-hidden to decorative SVG
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

// Testimonial data - memoized to prevent recreation
const testimonials = [
    {
    id: 1,
    name: "Melissa Brown",
    role: "MANAGING DIRECTOR, CENTER FOR WORKPLACE DEVELOPMENT",
    company: "Harvard Human Resources",
    quote:
      "Mourad is a highly skilled graphic designer and artist who creates innovative, visually appealing content. He is an agile learner who proactively seeks out opportunities to develop and grow. Combining exceptional technical skills with strong relationship-building, customer service and unmatched positivity, Mourad is a true gem to work with!",
  },
  {
    id: 5,
    name: "Selina Sarmiento",
    role: "Director of Admissions and Recruitment",
    company: "Harvard Medical School",
    quote:
      "Mourad is a pleasure to work with; enthusiastic, kind, and eager to learn. He quickly grasps new concepts and brings a positive, can-do attitude that will make him an asset to any team.",
  },
  {
    id: 3,
    name: "Kenton Doyle ",
    role: "Director",
    company: "Harvard Web Pubslishing",
    quote:
      "Mourad's warmth and empathy shined as he learned how to translate business needs into thoughtful user experiences. A fast-learning and terrific colleague, he was a joy to work with and will add value wherever he goes!",
  },

  {
    id: 2,
    name: "Abdelghani Bhala",
    role: "Principal Software Engineer",
    company: "LastPass",
    quote:
      "Mourad combines creativity with strategic thinking. His designs not only look stunning but also drive results. He's a rare talent who understands both aesthetics and functionality.",
  },
 
  
  {
    id: 4,
    name: "Andrew Camuso",
    role: "Executive Director of Dining",
    company: "Villanova University",
    quote:
      "When I hired Mourad at Harvard University, it was immediately clear that he brought a deep passion and strong desire to succeed. His dedication and drive were matched by his professionalism and positive attitude. Mourad is not only successful in his work, but also a well-rounded individual and an all-around great person to work with.",
  },
];

const TestimonialSlider = React.memo(function TestimonialSlider(): JSX.Element {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [slideDirection, setSlideDirection] = useState("right");
  const isDarkMode = useDarkMode(); // Use the custom hook

  // WCAG FIXES: CRITICAL WCAG FIX - Added refs for focus management
  const containerRef = useRef<HTMLDivElement>(null);
  const liveRegionRef = useRef<HTMLDivElement>(null);
  const skipToDataSourcesRef = useRef<HTMLAnchorElement>(null);

  useAnimation();

  // Auto-advance testimonials using controlled timeout
  useControlledTimeout(() => {
    goToNext();
  }, 7000);

  // Focus management when arriving at testimonials section
  useEffect(() => {
    // Function to handle focus when arriving at testimonials section
    const handleFocus = () => {
      // Small delay to ensure DOM is ready
      setTimeout(() => {
        // Focus the container to show the glow effect
        if (containerRef.current) {
          containerRef.current.focus();
          // Add a class to maintain the glow effect
          containerRef.current.classList.add(styles.maintainGlow);
        }
        // Then focus the skip link after a longer delay
        setTimeout(() => {
          if (skipToDataSourcesRef.current) {
            skipToDataSourcesRef.current.focus();
          }
          // Remove the glow class after an even longer delay
          setTimeout(() => {
            if (containerRef.current) {
              containerRef.current.classList.remove(
                styles.maintainGlow
              );
            }
          }, 2000); // Keep glow for 2 more seconds after skip link is focused
        }, 1500); // Wait 1.5 seconds before moving focus to skip link
      }, 100);
    };

    // Listen for focus on the testimonials heading
    const testimonialsHeading = document.getElementById(
      "testimonials-heading"
    );
    if (testimonialsHeading) {
      testimonialsHeading.addEventListener("focus", handleFocus);

      // Also check if we just arrived here
      if (document.activeElement === testimonialsHeading) {
        handleFocus();
      }
    }

    return () => {
      if (testimonialsHeading) {
        testimonialsHeading.removeEventListener("focus", handleFocus);
      }
    };
  }, []);

  // WCAG FIXES: CRITICAL WCAG FIX - Added keyboard navigation support
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    switch (event.key) {
      case "ArrowLeft":
        event.preventDefault();
        goToPrevious();
        break;
      case "ArrowRight":
        event.preventDefault();
        goToNext();
        break;
      case "Home":
        event.preventDefault();
        goToSpecific(0);
        break;
      case "End":
        event.preventDefault();
        goToSpecific(testimonials.length - 1);
        break;
    }
  };

  const goToPrevious = useCallback(() => {
    if (isAnimating) return;

    setSlideDirection("left");
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentIndex(prev => prev === 0 ? testimonials.length - 1 : prev - 1);
      setIsAnimating(false);
    }, 800);
  }, [isAnimating]);

  const goToNext = useCallback(() => {
    if (isAnimating) return;

    setSlideDirection("right");
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentIndex(prev => prev === testimonials.length - 1 ? 0 : prev + 1);
      setIsAnimating(false);
    }, 800);
  }, [isAnimating]);

  const goToSpecific = useCallback((index: number) => {
    if (isAnimating || index === currentIndex) return;

    setSlideDirection(index > currentIndex ? "right" : "left");
    setIsAnimating(true);

    setTimeout(() => {
      setCurrentIndex(index);
      setIsAnimating(false);
    }, 800);
  }, [isAnimating, currentIndex]);

  // WCAG FIXES: CRITICAL WCAG FIX - Update live region when testimonial changes
  useEffect(() => {
    if (liveRegionRef.current) {
      const current = testimonials[currentIndex];
      const element = liveRegionRef.current as HTMLElement;
      element.textContent = `Testimonial ${currentIndex + 1} of ${
        testimonials.length
      } from ${current.name}, ${current.role} at ${current.company}`;
    }
  }, [currentIndex]);

  // Handle skip to data sources - updated to match Header style
  const handleSkipToDataSources = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();

    // Hide the skip link by blurring it
    if (e.target instanceof HTMLElement) {
      e.target.blur();
    }

    const dataSourcesSection = document.getElementById(
      "data-sources-section"
    );
    if (dataSourcesSection) {
      dataSourcesSection.scrollIntoView({ behavior: "smooth", block: "start" });

      // After scrolling, focus on the data sources toggle button to trigger glow
      setTimeout(() => {
        // Focus the toggle button first to show glow
        const dataSourcesToggle = document.getElementById(
          "sources-heading"
        );
        if (dataSourcesToggle instanceof HTMLElement) {
          dataSourcesToggle.focus();
        }

        // Then focus the skip link after a delay
        setTimeout(() => {
          const dataSourcesSkipLink = document.getElementById(
            "data-sources-skip-link"
          );
          if (dataSourcesSkipLink instanceof HTMLElement) {
            dataSourcesSkipLink.focus();
          }
        }, 1500); // Delay to show glow effect
      }, 500); // Delay to allow smooth scroll to complete
    }
  };

  return (
    // WCAG FIXES: CRITICAL WCAG FIX - Added proper semantic structure and keyboard support
    <section
      className={`${styles.testimonialSlider} ${isDarkMode ? styles.dark : ""}`}
      aria-labelledby="testimonials-heading"
      data-theme={isDarkMode ? "dark" : "light"}
    >
      {/* WCAG FIXES: Skip to data sources link - only visible on focus */}
      <a
        ref={skipToDataSourcesRef}
        href="#data-sources-section"
        className={styles.skipContent}
        onClick={handleSkipToDataSources}
        id="testimonials-skip-link"
      >
        Skip to data sources
      </a>

      {/* WCAG FIXES: CRITICAL WCAG FIX - Added heading for semantic structure */}
      <h2
        id="testimonials-heading"
        className={styles.visuallyHidden}
        tabIndex={-1}
      >
        Customer Testimonials
      </h2>

      {/* WCAG FIXES: CRITICAL WCAG FIX - Added live region for dynamic content announcements */}
      <div
        ref={liveRegionRef}
        aria-live="polite"
        aria-atomic="true"
        className={styles.visuallyHidden}
      />

      <div
        ref={containerRef}
        className={styles.testimonialContainer}
        // WCAG FIXES: CRITICAL WCAG FIX - Added proper ARIA attributes
        role="region"
        aria-label="Testimonial carousel"
        aria-describedby="carousel-instructions"
        onKeyDown={handleKeyDown}
        tabIndex={-1}
      >
        {/* WCAG FIXES: CRITICAL WCAG FIX - Added instructions for screen reader users */}
        <div id="carousel-instructions" className={styles.visuallyHidden}>
          Use arrow keys to navigate between testimonials, Home to go to first,
          End to go to last
        </div>

        <div className={styles.testimonialContent}>
          <div
            className={`${styles.testimonialSlide} ${
              isAnimating
                ? styles[`slide${slideDirection === "left" ? "Left" : "Right"}`]
                : ""
            }`}
            // WCAG FIXES: CRITICAL WCAG FIX - Added proper ARIA attributes for current slide
            role="group"
            aria-labelledby={`testimonial-${currentIndex}-author`}
            aria-describedby={`testimonial-${currentIndex}-quote`}
          >
            <div className={styles.testimonialInner}>
              <div className={styles.testimonialText}>
                <blockquote
                  id={`testimonial-${currentIndex}-quote`}
                  className={styles.testimonialQuote}
                >
                  {testimonials[currentIndex].quote}
                </blockquote>
                <div
                  id={`testimonial-${currentIndex}-author`}
                  className={styles.testimonialAuthor}
                >
                  {testimonials[currentIndex].name}
                </div>
                <div className={styles.testimonialRole}>
                  {testimonials[currentIndex].role}
                </div>
                <div className={styles.testimonialCompany}>
                  {testimonials[currentIndex].company}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.testimonialNav}>
          <button
            onClick={goToPrevious}
            // WCAG FIXES: CRITICAL WCAG FIX - Enhanced button labels for better context
            aria-label={`Previous testimonial. Currently showing testimonial ${
              currentIndex + 1
            } of ${testimonials.length}`}
            disabled={isAnimating}
          >
            <ChevronLeft />
          </button>
          <button
            onClick={goToNext}
            // WCAG FIXES: CRITICAL WCAG FIX - Enhanced button labels for better context
            aria-label={`Next testimonial. Currently showing testimonial ${
              currentIndex + 1
            } of ${testimonials.length}`}
            disabled={isAnimating}
          >
            <ChevronRight />
          </button>
        </div>

        <div
          className={styles.testimonialDots}
          // WCAG FIXES: CRITICAL WCAG FIX - Added proper role and label for dot navigation
          role="tablist"
          aria-label="Testimonial navigation"
        >
          {testimonials.map((testimonial, index) => (
            <button
              key={index}
              onClick={() => goToSpecific(index)}
              className={`${styles.testimonialDot} ${
                currentIndex === index ? styles.active : ""
              }`}
              // WCAG FIXES: CRITICAL WCAG FIX - Enhanced dot button accessibility
              role="tab"
              aria-selected={currentIndex === index}
              aria-label={`Go to testimonial ${index + 1} from ${
                testimonial.name
              }`}
              tabIndex={currentIndex === index ? 0 : -1}
              disabled={isAnimating}
            />
          ))}
        </div>
      </div>

      {/* Anchor point for skip link */}
      <div id="after-testimonials"></div>
    </section>
  );
});

TestimonialSlider.displayName = 'TestimonialSlider';

export default TestimonialSlider;
