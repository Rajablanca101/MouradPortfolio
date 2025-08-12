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
          I&apos;m Mourad Saleh — a passionate visual designer with a degree in
          Visual Communication from the School of Fine Arts, Casablanca, and a
          Bachelor&apos;s in Digital Media from Harvard Extension School (HES). I also hold a graduate certificate in Front-End Web Development and a graduate certificate in Learning, Design &amp; Technology from the same HES.
          <br />
          <br />
          My knowledge of the web development ecosystem helps me approach design
          from multiple perspectives—not just aesthetics. Usability shapes the
          way I perceive ideas and bring them to life. Additionally, I&apos;m a
          certified Accessibility Document Specialist (ADS) through the
          International Association of Accessibility Professionals (IAAP).
          <br />
          <br />
          With over a decade of experience, I design for impact—across web, UX,
          print, and motion—always with a focus on clarity, inclusivity, and the
          user.
        </p>
      </main>
    </>
  );
};

export default TextBox;
