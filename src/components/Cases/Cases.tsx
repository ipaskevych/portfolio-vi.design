"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { cases, type CaseType } from "@/data/cases";
import VideoCard from "./VideoCard";
import PhotoCard from "./PhotoCard";
import styles from "./Cases.module.css";

type Filter = "all" | CaseType;

export default function Cases() {
  const t = useTranslations("Cases");
  const [filter, setFilter] = useState<Filter>("all");

  const filters: Filter[] = ["all", "video", "photo"];

  return (
    <section id="cases" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <h2 className={styles.title}>{t("title")}</h2>

          <div className={styles.tabs}>
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`${styles.tab} ${filter === f ? styles.tabActive : ""}`}
              >
                {t(f)}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          {cases.map((item, index) => {
            if (filter !== "all" && item.type !== filter) return null;
            return item.type === "video" ? (
              <VideoCard key={item.id} id={item.id} number={index + 1} />
            ) : (
              <PhotoCard
                key={item.id}
                id={item.id}
                number={index + 1}
                before={item.before}
                after={item.after}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
