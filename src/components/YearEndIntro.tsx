"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./YearEndIntro.module.css";

export function YearEndIntro({ className }: { className: string }) {
  const [finished, setFinished] = useState(false);
  if (finished) return null;

  return (
    <button
      type="button"
      aria-label="Skip intro"
      className={`${styles.intro} ${className}`}
      onClick={() => setFinished(true)}
      onKeyDown={(event) => {
        if (event.key === "Escape") setFinished(true);
      }}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) setFinished(true);
      }}
    >
      <span className={styles.film}>
        <Image src="/year-end/sun.png" alt="" fill sizes="100vw" loading="eager" className={styles.sun} />
        <Image src="/year-end/arc.png" alt="" fill sizes="100vw" loading="eager" className={styles.arc} />
        <Image src="/year-end/orbit.png" alt="" fill sizes="100vw" loading="eager" className={styles.orbit} />
      </span>
      <span className={styles.opening} />
      <span className={styles.titles}>
        <span>Digital Channels</span>
        <span>Year - End</span>
        <span>2026</span>
      </span>
      <span className={styles.logo}>
        <span className={styles.mark} />
        <span className={styles.divider} />
        <span className={styles.yearEnd} />
        <span className={styles.year} />
      </span>
    </button>
  );
}
