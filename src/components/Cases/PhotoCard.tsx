import { useTranslations } from "next-intl";
import { Image as ImageIcon } from "lucide-react";
import styles from "./Cases.module.css";

export default function PhotoCard({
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
          <span className={`${styles.play} ${styles.photoIcon}`}>
            <ImageIcon size={22} />
          </span>
          <span className={styles.label}>{t("photoLabel")}</span>
        </div>
      </div>
      <div className={styles.body}>
        <h3 className={styles.cardTitle}>{t(`items.${id}.title`)}</h3>
        <span className={styles.tag}>{t(`items.${id}.tag`)}</span>
      </div>
    </article>
  );
}
