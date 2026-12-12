import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "../LanguageSwitcher/LanguageSwitcher";
import styles from "./Header.module.css";
import AboutModal from "../AboutModal/AboutModal";

export default function Header() {
  const t = useTranslations("Header");

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo}>
          VI.DESIGN
        </Link>

        <nav className={styles.nav}>
          <AboutModal />
          <a href="#cases">{t("cases")}</a>
          <a href="#services">{t("services")}</a>
          <a href="#contact">{t("contact")}</a>
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}
