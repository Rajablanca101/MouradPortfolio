import { useEffect, useState, useRef } from "react";

declare const IntersectionObserver: any;

const skills = [
  { skill: "HTML", level: 80, color: "#fc4ec5" },
  { skill: "CSS", level: 80, color: "#c14eff" },
  { skill: "Adobe Creative Suite", level: 90, color: "#fbb111" },
  { skill: "React", level: 60, color: "#1cd883" },
  { skill: "Figma", level: 90, color: "#4c76ff" },
  { skill: "Digital Accessibility", level: 90, color: "#00d4ff" },
];

const useSkillsAnimation = () => {
  const [animatedLevels, setAnimatedLevels] = useState(skills.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const center = 100;
  const baseRadius = 90;
  const ringWidth = 4;
  const gap = 3;

  const circumference = (r) => 2 * Math.PI * r;

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: "0px",
      threshold: 0.3,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);

          skills.forEach(({ level }, i) => {
            setTimeout(() => {
              setAnimatedLevels((prev) => {
                const updated = [...prev];
                updated[i] = level;
                return updated;
              });
            }, i * 700);
          });
        }
      });
    };

    if (!IntersectionObserver) return;
    
    const observer = new IntersectionObserver(
      observerCallback,
      observerOptions
    );

    // Store the current ref value in a variable
    const currentSection = sectionRef.current;

    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      // Use the stored variable in cleanup
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, [hasAnimated]);

  return {
    skills,
    animatedLevels,
    center,
    baseRadius,
    ringWidth,
    gap,
    circumference,
    sectionRef,
  };
};

export default useSkillsAnimation;