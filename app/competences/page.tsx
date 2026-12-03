import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { skills } from "@/lib/portfolio";
export const metadata: Metadata = { title: "Compétences" };
export default function Skills() {
  return (
    <>
      <PageIntro
        label="02 / EXPERTISE"
        title="Compétences techniques"
        description="Les technologies et méthodes que j'utilise pour concevoir, développer et améliorer des applications."
      />
      <div className="skillGrid">
        {skills.map((s) => (
          <article className="skillCard" key={s.id}>
            <span className="eyebrow">/ {s.id}</span>
            <h2>{s.title}</h2>
            <p>{s.description}</p>
            <div className="tags">
              {s.items.map((i) => (
                <span key={i}>{i}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
      <section className="panel section">
        <p className="eyebrow">/ CONCEPTION DES DONNÉES</p>
        <h2>De la modélisation à l'application</h2>
        <p className="muted">
          Avec Looping et la méthode Merise, je structure les données avant leur
          intégration dans une application.
        </p>
        <div className="process">
          <div>
            <b>MCD</b>
            <span>Modèle conceptuel de données</span>
          </div>
          <span aria-hidden="true">→</span>
          <div>
            <b>MLD</b>
            <span>Modèle logique de données</span>
          </div>
          <span aria-hidden="true">→</span>
          <div>
            <b>SQL</b>
            <span>Implémentation en base</span>
          </div>
        </div>
      </section>
    </>
  );
}