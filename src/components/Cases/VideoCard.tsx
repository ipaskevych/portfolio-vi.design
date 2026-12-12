import { useTranslations } from "next-intl";
import { Play } from "lucide-react";
import styles from "./Cases.module.css";

export default function VideoCard({
  id,
  number,
}: {
  id: string;
  number: number;
}) {
  const t = useTranslations("Cases");

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <span className={styles.number}>
          № {String(number).padStart(2, "0")}
        </span>
        <div className={styles.center}>
          <button
            type="button"
            className={styles.play}
            aria-label={t("videoLabel")}
          >
            <Play size={22} fill="currentColor" />
          </button>
          <span className={styles.label}>{t("videoLabel")}</span>
        </div>
      </div>
      <div className={styles.body}>
        <h3 className={styles.cardTitle}>{t(`items.${id}.title`)}</h3>
        <span className={styles.tag}>{t(`items.${id}.tag`)}</span>
      </div>
    </article>
  );
}
