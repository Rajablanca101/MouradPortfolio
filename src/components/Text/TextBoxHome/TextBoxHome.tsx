import React from "react";
import styles from "./TextBoxHome.module.css";

const TextBox = () => {
  return (
    <>
      {/* WCAG FIXES: CRITICAL WCAG FIX - Added skip link for keyboard navigation (WCAG 2.4.1) */}
      <a href="#main-content" className={styles.skipContent}>
        Skip this section
      </a>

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
            <li>BA: Digital Media from Harvard Extension School (HES)</li>
            <li>Graduate certificate: Front-End Web Development (HES)</li>
            <li>
              Graduate certificate: Learning, Design &amp; Technology (HES)
            </li>
            <li>User Experience certificate: Google</li>
            <li>Accessibility and Inclusive Design: University of Illinois</li>

            <li>Accessibility Professional Certificate (ADS): IAAP</li>
            <li>BA: Visual Communication : School of Fine Arts</li>
          </ul>
        </div>

        <p></p>
      </main>
    </>
  );
};

export default TextBox;
