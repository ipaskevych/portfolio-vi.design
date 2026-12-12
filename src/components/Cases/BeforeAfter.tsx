"use client";

import { useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ChevronsLeftRight } from "lucide-react";
import styles from "./Cases.module.css";

interface Props {
  before?: string;
  after?: string;
  alt: string;
}

const sizes = "(max-width: 480px) 100vw, (max-width: 1024px) 50vw, 25vw";

export default function BeforeAfter({ before, after, alt }: Props) {
  const t = useTranslations("Cases");
  const [pos, setPos] = useState(50);

  return (
    <div
      className={styles.compare}
      style={{ "--pos": `${pos}%` } as React.CSSProperties}
    >
      {/* нижний слой: «после» */}
      <div className={`${styles.layer} ${styles.layerAfter}`}>
        {after && (
          <Image
            src={after}
            alt={`${alt}: ${t("after")}`}
            fill
            sizes={sizes}
            className={styles.img}
          />
        )}
      </div>

      {/* верхний слой: «до», обрезается ползунком */}
      <div className={`${styles.layer} ${styles.layerBefore}`}>
        {before && (
          <Image
            src={before}
            alt={`${alt}: ${t("before")}`}
            fill
            sizes={sizes}
            className={styles.img}
          />
        )}
      </div>

      <span className={`${styles.badge} ${styles.badgeLeft}`}>
        {t("before")}
      </span>
      <span className={`${styles.badge} ${styles.badgeRight}`}>
        {t("after")}
      </span>

      <div className={styles.divider} />
      <div className={styles.knob}>
        <ChevronsLeftRight size={20} />
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className={styles.range}
        aria-label={t("compare")}
      />
    </div>
  );
}
