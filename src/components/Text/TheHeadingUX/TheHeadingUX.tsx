import styles from "./TheHeadingUX.module.css";

export default function TheHeadingUX() {
  return (
    <section className={styles.wrapper}>
      <section className={styles.GalleryText}>
        <><h1>
          CASE STUDY      </h1>
          <h2 className={styles.GalleryHeading}>OCEANIA APP</h2>
        </>
      </section>
    </section>
  );
}