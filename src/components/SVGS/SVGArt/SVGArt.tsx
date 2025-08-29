// SVGArt.tsx
import React from "react";
import { useAnimation } from "../../../contexts/AnimationContext";
import styles from "./SVGArt.module.css";
import SVGCamillionimage from "./SVGArt.svg";
import SVGArtImage from "./SVGArtBoth.webp"; // Changed from .png to .webp

const SVGArt = () => {
  const { isPaused } = useAnimation();

  console.log("SVGArt render - isPaused:", isPaused);

  // Helper function to get the correct src
  const getImageSrc = (imageImport: string | { src: string }): string => {
    return typeof imageImport === "string" ? imageImport : imageImport.src;
  };

  // If animations are disabled, use WebP
  if (isPaused) {
    return (
      <section
        className={styles.container}
        aria-labelledby="art-banner-heading"
      >
        <h2 id="art-banner-heading" className={styles.srOnly}>
          Artist&apos;s Statement
        </h2>

        <div className={styles.svgWrapper}>
          <picture>
            {/* Provide PNG fallback for browsers that don't support WebP */}
            <source srcSet={getImageSrc(SVGArtImage)} type="image/webp" />
            <img
              src={getImageSrc(SVGArtImage).replace(".webp", ".png")} // Fallback to PNG
              alt="Artistic banner featuring impressionist-style artwork inspired by masters like Monet and Renoir"
              className={styles.svgImage}
              role="img"
            />
          </picture>
        </div>

        <div
          className={styles.textBox}
          role="region"
          aria-label="Artist's statement"
        >
          <p className="paragraph">
            Impressed by the mastery of artists like Monet, Renoir, Cezanne,
            Degas, and other influential artists from this captivating era, I
            often find myself vividly capturing on canvas the scenes I would
            typically see without the aid of my eyeglasses.
            <br />
            <br />
            For me, painting is more than a passion; it&apos;s a means of
            translating art dreams into 2D and sometimes 3D shapes. Every time I
            pick up my palette knife or brush, I find myself pondering Kazimir
            Malevich&apos;s theory of the &ldquo;death of art.&rdquo; As long as
            this theory remains theoretical and not a reality, I believe
            there&apos;s ample room to continue honing my artistic passion.
          </p>
        </div>
      </section>
    );
  }

  // If animations are enabled, use SVG
  return (
    <section className={styles.container} aria-labelledby="art-banner-heading">
      <h2 id="art-banner-heading" className={styles.srOnly}>
        Artist&apos;s Statement
      </h2>

      <div className={styles.svgWrapper}>
        <object
          type="image/svg+xml"
          data={getImageSrc(SVGCamillionimage)}
          className={styles.svgObject}
          aria-label="Artistic banner featuring impressionist-style artwork"
          role="img"
        >
          {/* Fallback: Use a simple message instead of img with imported SVG */}
          <p>Your browser does not support SVG</p>
        </object>
      </div>

      <div
        className={styles.textBox}
        role="region"
        aria-label="Artist's statement"
      >
        <p className="paragraph">
          Impressed by the mastery of artists like Monet, Renoir, Cezanne,
          Degas, and other influential artists from this captivating era, I
          often find myself vividly capturing on canvas the scenes I would
          typically see without the aid of my eyeglasses.
          <br />
          <br />
          For me, painting is more than a passion; it&apos;s a means of
          translating ArtDreams into 2D and sometimes 3D shapes. Every time I
          pick up my palette knife or brush, I find myself pondering Kazimir
          Malevich&apos;s theory of the &ldquo;death of art.&rdquo; As long as
          this theory remains theoretical and not a reality, I believe
          there&apos;s ample room to continue honing my artistic passion.
        </p>
      </div>
    </section>
  );
};

export default SVGArt;
