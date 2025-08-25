import React, {
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
} from "react";
import styles from "./TimeLineBranding.module.css";
import TimeLineBrandingItem from "./TimeLineBrandingItem";
import { useDarkMode } from "../../Hooks/useDarkMode";

export default function TimeLineBranding() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressLineRef = useRef<HTMLDivElement>(null);
  const milestoneRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  const [progressHeight, setProgressHeight] = useState(0);
  const [visibleMilestones, setVisibleMilestones] = useState(new Set());
  const [currentStep, setCurrentStep] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const isDarkMode = useDarkMode();

  const targetHeight = useRef(0);
  const animationId = useRef<number | null>(null);

  const timelineData = useMemo(
    () => [
      {
        id: "discover",
        step: 1,
        date: "PHASE 1",
        title: "Define Brand Strategy",
        company: "Focus: Visual | Verbal | Experiential",
        description:
          "Clarify why the brand exists, what it stands for, and whom it serves.",
      },
      {
        id: "define-ideate",
        step: 2,
        date: "PHASE 2",
        title: "Develop Brand Identity",
        company: "Focus: Visual | Verbal | Experiential",
        description:
          "• <span class='blueText'>Visual Elements</span>: rules for logo, color palette, typography, iconography, layout & spacing, guidelines for imagery, moodboard (visual direction), accessibility (contrast, legibility, visual clarity).\n\n• <span class='blueText'>Verbal Elements</span>: tone of voice, language style, messaging guidelines.\n\n• <span class='blueText'>Experiential Elements</span>: define how the brand feels in interactions (digital and physical), ensure consistency across touchpoints (web, print, product, social), and address accessibility beyond visuals (overall usability).",
      },
      {
        id: "design-test",
        step: 3,
        date: "PHASE 3",
        title: "Build Brand Assets",
        company: "Style Guide | Pattern Library | Design System",
        description:
          "• <span class='blueText'>Style Guide</span> (Visual Rules): Build the brand's look—colors, typography, logos, imagery, and spacing—to keep visuals consistent.\n\n• <span class='blueText'>Pattern Library</span> (UI Components): A collection of reusable interface parts (buttons, forms, navigation) that ensure consistency in digital products.\n\n• <span class='blueText'>Design System</span> (Everything Together): A complete framework combining style guide and pattern library, unified by principles to guide design and development at scale.",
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

        const shouldBeVisible =
          progressHeight >= relativePosition - 20 ||
          (milestoneRect.top < viewportHeight * 0.8 &&
            milestoneRect.bottom > 0);

        if (shouldBeVisible) {
          newVisible.add(id);
          const stepData = timelineData.find((item) => item.id === id);
          if (stepData && stepData.step > newCurrentStep) {
            newCurrentStep = stepData.step;
          }
        }
      }
    });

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
    const scrollTrigger = viewportHeight * 0.7;

    const lastMilestone = Object.values(milestoneRefs.current).pop();
    if (!lastMilestone) return;

    const lastMilestoneRect = lastMilestone.getBoundingClientRect();
    const timelineTop = timelineRect.top;
    const maxHeight = lastMilestoneRect.top - timelineTop;

    let scrollProgress = 0;

    if (timelineTop < scrollTrigger) {
      const scrolledDistance = scrollTrigger - timelineTop;
      const totalTimelineHeight = timelineRect.height;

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

    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleResize = () => {
      handleScrollProgress();
    };
    window.addEventListener("resize", handleResize, { passive: true });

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

  const headingLevel = 2;

  return (
    <div
      className={`${styles.collapsibleWrapper} ${
        isDarkMode ? styles.darkMode : ""
      }`}
    >
      <button
        className={styles.toggleButton}
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
        aria-controls="timeline-content"
      >
        <h2 className={styles.toggleTitle}>Discover The Branding process</h2>
        <span
          className={`${styles.toggleIcon} ${
            isExpanded ? styles.expanded : ""
          }`}
        >
          ›
        </span>
      </button>

      <div
        id="timeline-content"
        className={`${styles.collapsibleContent} ${
          isExpanded ? styles.expanded : styles.collapsed
        }`}
        aria-hidden={!isExpanded}
      >
        <div
          className={`${styles.container} ${isDarkMode ? styles.darkMode : ""}`}
        >
          <div className={styles.srOnly} aria-live="polite" aria-atomic="true">
            {currentStep > 0 &&
              `Timeline progress: Step ${currentStep} of ${timelineData.length} completed`}
          </div>

          <div
            className={styles.track}
            ref={timelineRef}
            role="region"
            aria-label="Design Process Timeline"
          >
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

            <ol className={styles.stepsList} role="list">
              {timelineData.map((item) => (
                <li
                  key={item.id}
                  className={`${styles.stepItem} ${
                    visibleMilestones.has(item.id)
                      ? styles.visible
                      : styles.hidden
                  }`}
                  ref={setMilestoneRef(item.id)}
                  role="listitem"
                  tabIndex={0}
                  aria-label={`Timeline step ${item.step}: ${item.title}`}
                  aria-describedby={`milestone-${item.id}-description`}
                  aria-current={currentStep === item.step ? "step" : undefined}
                  onKeyDown={(e) => handleKeyDown(e, item.id)}
                >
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
                    <TimeLineBrandingItem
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
      </div>
    </div>
  );
}
