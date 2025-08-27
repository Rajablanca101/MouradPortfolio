import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";
import styles from "./Timeline.module.css";
import TimelineItem from "./TimelineItem";
import { useDarkMode } from "../../Hooks/useDarkMode";
import SkipButton from "../../UI/SkipButton/SkipButton";

export default function Timeline() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const [progressHeight, setProgressHeight] = useState(0);
  const [visibleMilestones, setVisibleMilestones] = useState(new Set());
  // WCAG FIXES: CRITICAL WCAG FIX - Added state to track current step for screen readers
  const [currentStep, setCurrentStep] = useState(0);
  const isDarkMode = useDarkMode();

  const targetHeight = useRef(0);
  const animationId = useRef<number | null>(null);

  // WCAG FIXES: CRITICAL WCAG FIX - Timeline data structure for better accessibility
  // Wrapped in useMemo to prevent recreating on every render
  const timelineData = useMemo(
    () => [
      {
        id: "discover",
        step: 1,
        date: "PHASE 1",
        title: "Discover & Study",
        company: "Research – Empathy Map – Persona",
        description:
          "Understand user needs through research, map emotions and pain points, and create realistic user personas to guide design decisions.",
      },
      {
        id: "define-ideate",
        step: 2,
        date: "PHASE 2",
        title: "Define & Ideate",
        company: "User Journey Map – Brainstorming – User Task – User Flow",
        description:
          "Analyze the full user experience, generate solution ideas, and outline both linear and non-linear paths users follow to reach their goals.",
      },
      {
        id: "design-test",
        step: 3,
        date: "PHASE 3",
        title: "Design & Test",
        company: "Wireframes – Prototypes – Testing",
        description:
          "Translate concepts into tangible designs and validate them through user testing, surveys, and feedback.",
      },
    ],
    []
  );

  const animateProgressLine = useCallback(() => {
    setProgressHeight((current) => {
      const difference = targetHeight.current - current;

      if (Math.abs(difference) < 0.5) {
        if (animationId.current) {
          cancelAnimationFrame(animationId.current);
          animationId.current = null;
        }
        return targetHeight.current;
      }

      const newHeight = current + difference * 0.08;
      animationId.current = requestAnimationFrame(animateProgressLine);
      return newHeight;
    });
  }, []);

  const checkMilestoneVisibility = useCallback(() => {
    if (!timelineRef.current) return;

    const timelineRect = timelineRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const newVisible = new Set();
    let newCurrentStep = 0;

    Object.entries(milestoneRefs.current).forEach(([id, ref]) => {
      if (ref) {
        const milestoneRect = ref.getBoundingClientRect();
        const relativePosition = milestoneRect.top - timelineRect.top;

        // Check if milestone should be visible based on progress line height and viewport position
        const shouldBeVisible =
          progressHeight >= relativePosition - 20 ||
          (milestoneRect.top < viewportHeight * 0.8 &&
            milestoneRect.bottom > 0);

        if (shouldBeVisible) {
          newVisible.add(id);
          // WCAG FIXES: CRITICAL WCAG FIX - Update current step for screen readers
          const stepData = timelineData.find((item) => item.id === id);
          if (stepData && stepData.step > newCurrentStep) {
            newCurrentStep = stepData.step;
          }
        }
      }
    });

    // WCAG FIXES: CRITICAL WCAG FIX - Update current step state
    setCurrentStep(newCurrentStep);

    setVisibleMilestones((prev) => {
      const hasChanges =
        prev.size !== newVisible.size ||
        [...newVisible].some((id) => !prev.has(id));
      return hasChanges ? newVisible : prev;
    });
  }, [progressHeight, timelineData]);

  const handleScrollProgress = useCallback(() => {
    if (!timelineRef.current) return;

    const timelineRect = timelineRef.current.getBoundingClientRect();
    const viewportHeight = window.innerHeight;
    const scrollTrigger = viewportHeight * 0.7; // Adjusted trigger point

    const lastMilestone = Object.values(milestoneRefs.current).pop();
    if (!lastMilestone) return;

    const lastMilestoneRect = lastMilestone.getBoundingClientRect();
    const timelineTop = timelineRect.top;
    const maxHeight = lastMilestoneRect.top - timelineTop;

    // Calculate progress based on how much of the timeline has scrolled into view
    let scrollProgress = 0;

    if (timelineTop < scrollTrigger) {
      // Timeline is in view, calculate progress
      const scrolledDistance = scrollTrigger - timelineTop;
      const totalTimelineHeight = timelineRect.height;

      // Normalize progress to be between 0 and maxHeight
      scrollProgress = (scrolledDistance / totalTimelineHeight) * maxHeight;
      scrollProgress = Math.max(0, Math.min(scrollProgress, maxHeight));
    }

    if (Math.abs(targetHeight.current - scrollProgress) > 1) {
      targetHeight.current = scrollProgress;

      if (!animationId.current) {
        animationId.current = requestAnimationFrame(animateProgressLine);
      }
    }
  }, [animateProgressLine]);

  // WCAG FIXES: CRITICAL WCAG FIX - Keyboard navigation support
  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLLIElement>,
    stepId: string
  ) => {
    const currentIndex = timelineData.findIndex((item) => item.id === stepId);
    let targetIndex = currentIndex;

    switch (event.key) {
      case "ArrowDown":
      case "ArrowRight":
        event.preventDefault();
        targetIndex = Math.min(currentIndex + 1, timelineData.length - 1);
        break;
      case "ArrowUp":
      case "ArrowLeft":
        event.preventDefault();
        targetIndex = Math.max(currentIndex - 1, 0);
        break;
      case "Home":
        event.preventDefault();
        targetIndex = 0;
        break;
      case "End":
        event.preventDefault();
        targetIndex = timelineData.length - 1;
        break;
      default:
        return;
    }

    const targetElement = milestoneRefs.current[timelineData[targetIndex].id];
    if (targetElement) {
      (targetElement as any).focus();
    }
  };

  useEffect(() => {
    checkMilestoneVisibility();
  }, [progressHeight, checkMilestoneVisibility]);

  useEffect(() => {
    const handleScroll = () => {
      handleScrollProgress();
    };

    // Add scroll event listener
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Also add resize event listener to recalculate on window resize
    const handleResize = () => {
      handleScrollProgress();
    };
    window.addEventListener("resize", handleResize, { passive: true });

    // Initial calculation
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (animationId.current) {
        cancelAnimationFrame(animationId.current);
      }
    };
  }, [handleScrollProgress]);

  const setMilestoneRef = (id: string) => (element: HTMLElement | null) => {
    milestoneRefs.current[id] = element;
  };

  // Determine appropriate heading level based on parent context
  const headingLevel = 2; // Assuming this component is used within a page that has an h1

  return (
    <div className={`${styles.container} ${isDarkMode ? styles.darkMode : ""}`}>
      <SkipButton href="#slider-phone-right">
        Skip Timeline - Go to Phone Slider
      </SkipButton>
      
      {/* WCAG FIXES: CRITICAL WCAG FIX - Added screen reader only progress announcement */}
      <div className={styles.srOnly} aria-live="polite" aria-atomic="true">
        {currentStep > 0 &&
          `Timeline progress: Step ${currentStep} of ${timelineData.length} completed`}
      </div>

      {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper semantic structure and ARIA labels */}
      <div
        className={styles.track}
        ref={timelineRef}
        role="region"
        aria-label="Design Process Timeline"
      >
        {/* WCAG FIXES: CRITICAL WCAG FIX - Added accessible description for progress line */}
        <div
          className={styles.progressBar}
          ref={progressLineRef}
          style={{ height: `${progressHeight}px` }}
          role="progressbar"
          aria-label="Timeline progress indicator"
          aria-valuenow={currentStep}
          aria-valuemin={0}
          aria-valuemax={timelineData.length}
          aria-valuetext={`${currentStep} of ${timelineData.length} steps completed`}
        />

        {/* WCAG FIXES: CRITICAL WCAG FIX - Added proper list structure for timeline items */}
        <ol className={styles.stepsList} role="list">
          {timelineData.map((item, index) => (
            <li
              key={item.id}
              className={`${styles.stepItem} ${
                visibleMilestones.has(item.id) ? styles.visible : styles.hidden
              }`}
              ref={setMilestoneRef(item.id)}
              role="listitem"
              tabIndex={0}
              aria-label={`Timeline step ${item.step}: ${item.title}`}
              aria-describedby={`milestone-${item.id}-description`}
              aria-current={currentStep === item.step ? "step" : undefined}
              onKeyDown={(e) => handleKeyDown(e, item.id)}
            >
              {/* WCAG FIXES: CRITICAL WCAG FIX - Enhanced milestone marker with proper ARIA */}
              <div
                className={styles.stepDot}
                role="img"
                aria-label={
                  visibleMilestones.has(item.id)
                    ? `Step ${item.step} completed`
                    : `Step ${item.step} pending`
                }
              />

              <div className={styles.stepContent}>
                <TimelineItem
                  date={item.date}
                  title={item.title}
                  company={item.company}
                  description={item.description}
                  isVisible={visibleMilestones.has(item.id)}
                  stepId={item.id}
                  headingLevel={headingLevel}
                />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
