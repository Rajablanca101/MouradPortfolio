import React from "react";
import styles from "./TextBoxHome.module.css";
import SkipButton from "../../UI/SkipButton/SkipButton";

const TextBox = () => {
  const handleSkipClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    
    // Function to scroll to the element
    const scrollToElement = () => {
      const bannerElement = document.getElementById('banner-text-chart');
      if (bannerElement) {
        bannerElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        // Add a small delay before focusing to ensure scroll completes
        setTimeout(() => {
          bannerElement.focus();
        }, 100);
        return true;
      }
      return false;
    };

    // Try to scroll immediately
    if (scrollToElement()) {
      return;
    }

    // If element not found, wait for lazy loading to complete
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.type === 'childList') {
          for (const node of mutation.addedNodes) {
            if (node instanceof Element && 
                (node.id === 'banner-text-chart' || 
                 node.querySelector('#banner-text-chart'))) {
              if (scrollToElement()) {
                observer.disconnect();
                return;
              }
            }
          }
        }
      }
    });

    // Watch for DOM changes
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Disconnect observer after 5 seconds as fallback
    setTimeout(() => {
      observer.disconnect();
    }, 5000);
  };

  return (
    <div id="textbox-home-container" tabIndex={-1}>
      {/* WCAG FIXES: CRITICAL WCAG FIX - Added skip link for keyboard navigation (WCAG 2.4.1) */}
      <SkipButton
        href="#banner-text-chart"
        onClick={handleSkipClick}
      >
        Skip to Skills section
      </SkipButton>

      {/* WCAG FIXES: CRITICAL WCAG FIX - Added id for skip link target and tabindex for programmatic focus (WCAG 2.4.3) */}
      <main
        id="main-content"
        className={styles.boxAnimated}
        lang="en"
        tabIndex={-1}
      >
        {/* Changed to h1 for proper heading hierarchy as this appears to be the main heading */}
        {/* <h1 className="heading">Welcome to my world</h1> */}
        <h1>Welcome to my world</h1>
        <p className="paragraph">
          I&apos;m Mourad Saleh — a passionate visual designer. My knowledge of
          the web development ecosystem allows me to approach design from
          multiple perspectives—not just aesthetics. Usability shapes how I
          perceive ideas and bring them to life. I’m deeply inspired by the
          German Bauhaus concept of form follows function (FFF), where usability
          guides aesthetics to shine.
        </p>

        <div className={styles.educationSection}>
          <h2>Education & Certifications</h2>
          <ul className={styles.educationList}>
            <li>BA: Digital Media - Harvard Extension School (HES)</li>
            <li>Graduate certificate: Front-End Web Development-HES</li>
            <li>
              Graduate certificate: Learning, Design &amp; Technology-HES
            </li>
            <li>User Experience certificate: Google</li>
            <li>Accessibility & Inclusive Design: University of Illinois</li>
            <li>Accessibility Professional Certificate (ADS)-IAAP</li>
            <li>BA: Visual Communication-School of Fine Arts</li>
          </ul>
        </div>

        <p></p>
      </main>
    </div>
  );
};

export default TextBox;
