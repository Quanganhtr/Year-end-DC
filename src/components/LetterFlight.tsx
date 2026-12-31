import Image from "next/image";
import styles from "./LetterFlight.module.css";

// Center and exported width of each plane in the 1920 × 1080 Sending frame.
const planes = [
  [161, 639, 337],
  [1502, 963, 727],
  [730, 890, 385],
  [1794, 401, 482],
  [1433, 144, 282],
  [532, 322, 275],
  [875, 54, 219],
  [133, 124, 219],
  [1072, 459, 451],
];

export function LetterFlight({ onFinish }: { onFinish: () => void }) {
  return (
    <div
      aria-hidden="true"
      className={styles.sky}
      onAnimationEnd={(event) => {
        if (event.target === event.currentTarget) onFinish();
      }}
    >
      {[styles.lead, styles.main, styles.trail].map((wave) => (
        <div className={wave} key={wave}>
          {planes.map(([x, y, width], index) => (
            <span
              key={index}
              className={styles.plane}
              style={{
                left: `${(x / 1920) * 100}%`,
                top: `${(y / 1080) * 100}%`,
                width: `calc(${(width / 1920) * 100}% * var(--size))`,
              }}
            >
              <Image src={`/year-end/plane-${index}.svg`} alt="" width={width} height={Math.round(width * .65)} loading="eager" className="h-auto w-full" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
