import React from "react";
import { useDarkMode } from "../../Hooks/useDarkMode";
import SkipButton from "../../UI/SkipButton/SkipButton";
import styles from "./GradientAnimatedTextBranding.module.css";

export default function GradientAnimatedTextBranding() {
  const isDarkMode = useDarkMode();

  return (
    // WCAG FIXES: Added main landmark for screen reader navigation - CRITICAL WCAG FIX
    <main className={styles.wrapper}>
      <section
        className={`${styles.container} ${isDarkMode ? styles.darkMode : ""}`}
      >
        {/* WCAG FIXES: Changed to h1 for proper heading hierarchy - CRITICAL WCAG FIX */}
        {/* <h1 className="heading">All in One Place</h1> */}
         <h1 >All in One Place</h1>
        <p className="paragraph">
With over 60% of web traffic coming from mobile devices, having a responsive website is no longer optional—it’s essential. A site that adapts to any screen ensures users enjoy a smooth, consistent experience, whether they’re browsing on a phone, tablet, or desktop.<br/><br/>
Since 53% of visitors leave if a site is hard to use or too slow, prioritizing responsiveness not only improves engagement and retention but also strengthens search rankings and brand credibility. One design, everywhere your audience is.
 So, choosing design elements such as typeface, color, and overall aesthetics is not independent of their responsiveness.

        </p>
      </section>
      
      <SkipButton href="#video-section">
        Skip to Video Section
      </SkipButton>
    </main>
  );
}