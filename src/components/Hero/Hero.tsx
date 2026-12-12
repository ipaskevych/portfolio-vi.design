import Image from "next/image";
import { useTranslations } from "next-intl";
import heroImage from "../../../public/Hero1.webp";
import styles from "./Hero.module.css";

export default function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className={styles.hero}>
      <h1 className={styles.srOnly}>{t("title")}</h1>
      <Image
        src={heroImage}
        alt={t("alt")}
        priority
        sizes="100vw"
        className={styles.image}
      />
    </section>
  );
}
