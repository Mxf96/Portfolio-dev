"use client";

import Image from "next/image";
import { useId, useRef } from "react";
import styles from "./CertificationViewer.module.scss";

type CertificationViewerProps = {
  image: string;
  title: string;
};

export default function CertificationViewer({
  image,
  title,
}: CertificationViewerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const imageSrc = encodeURI(`${basePath}${image}`);

  const openModal = () => {
    dialogRef.current?.showModal();
  };

  const closeModal = () => {
    dialogRef.current?.close();
  };

  return (
    <div className={styles.certification}>
      <h3 className={styles.label}>Certification obtenue</h3>

      <button
        type="button"
        className={styles.thumbnail}
        onClick={openModal}
        aria-label={`Agrandir la certification : ${title}`}
        aria-haspopup="dialog"
      >
        <div className={styles.preview}>
          <Image
            src={imageSrc}
            alt=""
            fill
            sizes="(max-width: 600px) 100vw, 320px"
            unoptimized
          />
        </div>

        <span className={styles.zoomLabel}>Agrandir la certification ↗</span>
      </button>

      <dialog
        ref={dialogRef}
        className={styles.modal}
        aria-labelledby={titleId}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeModal();
          }
        }}
      >
        <div className={styles.modalContent}>
          <div className={styles.modalHeader}>
            <h2 id={titleId}>{title}</h2>

            <button
              type="button"
              className={styles.closeButton}
              onClick={closeModal}
              aria-label="Fermer la certification"
            >
              ×
            </button>
          </div>

          <div className={styles.fullImage}>
            <Image
              src={imageSrc}
              alt={`Certification : ${title}`}
              fill
              sizes="100vw"
              unoptimized
            />
          </div>
        </div>
      </dialog>
    </div>
  );
}