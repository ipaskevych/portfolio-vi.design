import { useTranslations } from "next-intl";
import BeforeAfter from "./BeforeAfter";
import styles from "./Cases.module.css";

interface Props {
  id: string;
  number: number;
  before?: string;
  after?: string;
}

export default function PhotoCard({ id, number, before, after }: Props) {
  const t = useTranslations("Cases");

  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <span className={styles.number}>
          № {String(number).padStart(2, "0")}
        </span>
        <BeforeAfter
          before={before}
          after={after}
          alt={t(`items.${id}.title`)}
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.cardTitle}>{t(`items.${id}.title`)}</h3>
        <span className={styles.tag}>{t(`items.${id}.tag`)}</span>
      </div>
    </article>
  );
}
