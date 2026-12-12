"use client";

import { useRef } from "react";
import { useTranslations } from "next-intl";
import { X } from "lucide-react";
import styles from "./AboutModal.module.css";

export default function AboutModal() {
  const h = useTranslations("Header");
  const t = useTranslations("About");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const paragraphs = t.raw("paragraphs") as string[];

  return (
    <>
      <button type="button" onClick={() => dialogRef.current?.showModal()}>
        {h("about")}
      </button>

      <dialog
        ref={dialogRef}
        className={styles.dialog}
        onClick={(e) => {
          // клик по затемнённому фону закрывает окно
          if (e.target === e.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className={styles.content}>
          <button
            type="button"
            className={styles.close}
            onClick={() => dialogRef.current?.close()}
            aria-label={t("close")}
          >
            <X size={20} />
          </button>

          <p className={styles.eyebrow}>{t("title")}</p>
          <p className={styles.lead}>{t("lead")}</p>

          {paragraphs.map((text, i) => (
            <p key={i} className={styles.text}>
              {text}
            </p>
          ))}
        </div>
      </dialog>
    </>
  );
}
