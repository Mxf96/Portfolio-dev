import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/portfolio";
import styles from "./ProjectCard.module.scss";
export default function ProjectCard({ project: p }: { project: Project }) {
  return (
    <article className={styles.card}>
      <Link href={`/projets/${p.slug}`} className={styles.link}>
        <div
          className={`${styles.visual} ${styles[p.color] || ""}`}
          aria-hidden="true"
        >
          {p.image ? (
            <Image
              src={p.image}
              alt=""
              fill
              sizes="(max-width: 720px) 100vw, 33vw"
              className={styles.image}
            />
          ) : (
            <>
              <span className={styles.visualTag}>{p.label}</span>
              <span className={styles.mark}>
                {p.mark}
                <span>.</span>
              </span>
              <span className={styles.visualIndex}>/ {p.slug}</span>
            </>
          )}
        </div>
        <div className={styles.content}>
          <div className="eyebrow">
            {p.category} <span>·</span> {p.status}
          </div>
          <h3>
            {p.name} <span aria-hidden="true">↗</span>
          </h3>
          <p>{p.summary}</p>
          <div className="tags">
            {p.stack.slice(0, 4).map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}