import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/lib/portfolio";
import PageIntro from "@/components/PageIntro";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  return p
    ? { title: p.name, description: p.summary }
    : { title: "Projet introuvable" };
}
export default async function ProjectDetail({ params }: Props) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <>
      <Link className="textLink backLink" href="/projets">
        ← Tous les projets
      </Link>
      <PageIntro
        label={`${p.label} / ${p.status}`}
        title={p.name}
        description={p.summary}
      />
      {p.image && (
        <div className="detailImage">
          <Image
            src={p.image}
            alt={`Capture du projet ${p.name}`}
            fill
            sizes="(max-width: 720px) 100vw, 1100px"
          />
        </div>
      )}
      <div className="twoCols detailGrid">
        <article className="panel prose">
          <h2>Contexte du projet</h2>
          <p>{p.context}</p>
          <h2>
            {p.status === "En préparation"
              ? "Fonctionnalités prévues"
              : "Fonctionnalités"}
          </h2>
          <ul className="featureList">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </article>
        <aside className="panel">
          <p className="eyebrow">/ FICHE TECHNIQUE</p>
          <dl className="infoList">
            <dt>Rôle</dt>
            <dd>{p.role}</dd>
            <dt>Statut</dt>
            <dd>{p.status}</dd>
            <dt>Technologies</dt>
            <dd>
              <div className="tags">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </dd>
          </dl>
          {(p.github || p.demo) && (
            <div className="actions">
              {p.github && (
                <a
                  className="button secondary"
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub ↗
                </a>
              )}
              {p.demo && (
                <a
                  className="button primary"
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  Démo ↗
                </a>
              )}
            </div>
          )}
        </aside>
      </div>
    </>
  );
}