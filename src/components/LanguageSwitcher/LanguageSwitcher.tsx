"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale } from "next-intl";
import { ChevronDown } from "lucide-react";
import { RU, GB, DE } from "country-flag-icons/react/3x2";
import { usePathname, useRouter } from "@/i18n/navigation";
import styles from "./LanguageSwitcher.module.css";

const languages = [
  { code: "ru", label: "RU", Flag: RU },
  { code: "en", label: "EN", Flag: GB },
  { code: "de", label: "DE", Flag: DE },
] as const;

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = languages.find((l) => l.code === locale) ?? languages[0];

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const change = (code: (typeof languages)[number]["code"]) => {
    setOpen(false);
    router.replace(pathname, { locale: code });
  };

  return (
    <div className={styles.wrapper} ref={ref}>
      <button
        type="button"
        className={styles.button}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <current.Flag className={styles.flag} />
        <span>{current.label}</span>
        <ChevronDown
          size={16}
          className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
        />
      </button>

      {open && (
        <ul className={styles.list} role="listbox">
          {languages.map(({ code, label, Flag }) => (
            <li key={code}>
              <button
                type="button"
                className={`${styles.option} ${
                  code === locale ? styles.active : ""
                }`}
                onClick={() => change(code)}
              >
                <Flag className={styles.flag} />
                <span>{label}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
