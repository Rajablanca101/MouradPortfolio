
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useDarkMode } from "../../Hooks/useDarkMode";
import styles from "./BannerElephant.module.css";
import imgElephant from "./elephant.svg";

declare const IntersectionObserver: any;

const HighlightedText = ({ text }: { text: string }) => {
  const wordsToHighlight = [
    { word: "ARIA roles", color: "#97a7ff" },
    { word: "keyboard accessibility", color: "#97a7ff" },
    { word: "semantic HTML", color: "#97a7ff" },
    { word: "color contrast", color: "#97a7ff" },
    { word: "graphs", color: "#97a7ff" },
    { word: "images", color: "#97a7ff" },
    { word: "visual", color: "#97a7ff" },
    { word: "hearing", color: "#97a7ff" },
    { word: "physical", color: "#97a7ff" },
    { word: "motor", color: "#97a7ff" },
    { word: "cognitive or learning impairment", color: "#97a7ff" },
    { word: "flashing content", color: "#97a7ff" },
    { word: "(ADA)", color: "#97a7ff" },
    { word: "Section 508", color: "#97a7ff" },
    { word: "(WCAG)", color: "#97a7ff" }
  ];

  const createRegexPattern = () => {
    const escapedWords = wordsToHighlight.map(({ word }) => 
      word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    );
    return new RegExp(`(${escapedWords.join('|')})`, 'gi');
  };

  const parts = text.split(createRegexPattern());

  return (
    <>
      {parts.map((part, index) => {
        const matchedWord = wordsToHighlight.find(
          ({ word }) => word.toLowerCase() === part.toLowerCase()
        );
        
        if (matchedWord) {
          return (
            <span key={index} style={{ color: matchedWord.color }}>
              {part}
            </span>
          );
        }
        return <React.Fragment key={index}>{part}</React.Fragment>;
      })}
    </>
  );
};

export default function BannerElephant({ imageAlt = "Elephant illustration" }) {
  const [isVisible, setIsVisible] = useState(false);
  const isDarkMode = useDarkMode();
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!IntersectionObserver) return;

    const observer = new IntersectionObserver(
      ([entry]: any[]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.3,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <main
      ref={sectionRef}
      className={styles.section}
      role="main"
      aria-label="Accessibility compliance information"
      data-theme={isDarkMode ? "dark" : "light"}
    >
      <div className={styles.content}>
        <h1 aria-level={2}>
          It&rsquo;s Time to Address the Elephant in the Room
        </h1>
        <p className="paragraph">
          <HighlightedText text="Whether you're working with a webpage, Word document, PowerPoint presentation, or PDF, accessibility is the key to effective communication with all audiences." />
          <br />
          <br />
          <HighlightedText text="To create inclusive and compliant designs, it's important to understand standards such as the Americans with Disabilities Act (ADA), Section 508, and the Web Content Accessibility Guidelines (WCAG)." />
          <br />
          <br />
          <HighlightedText text="This includes the proper use of ARIA roles, ensuring keyboard accessibility, employing semantic HTML elements, maintaining sufficient color contrast, and using visuals like graphs and images appropriately—all while respecting the needs of users with visual, hearing, physical, motor, and cognitive or learning impairments, as well as those sensitive to flashing content." />
        </p>
      </div>
      <div
        className={`${styles.imageWrapper} ${isVisible ? styles.visible : ""}`}
      >
        <Image
          src={imgElephant}
          alt=""
          className={styles.image}
          role="presentation"
          aria-hidden="true"
          style={{
            width: "100%",
            height: "auto",
          }}
          width={600} // Set actual width of your image
          height={400} // Set actual height of your image
          priority={false}
          quality={90}
        />
      </div>
    </main>
  );
}
