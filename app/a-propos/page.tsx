import type { Metadata } from "next";
import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import { profile } from "@/lib/portfolio";
export const metadata: Metadata = { title: "À propos" };
export default function About() {
  return (
    <>
      <PageIntro
        label="01 / PROFIL"
        title="À propos de moi"
        description="Mon parcours, ma façon de travailler et les domaines dans lesquels je développe mes compétences."
      />
      <div className="twoCols">
        <article className="panel prose">
          <h2>
            {profile.name}, {profile.title.toLowerCase()}
          </h2>
          <p>
            Je développe des interfaces web et m'intéresse à l'ensemble du cycle
            de conception d'une application : modélisation des données,
            intégration d'API, logique serveur, tests et déploiement.
          </p>
          <p>
            Mon parcours de formation en développement front-end chez
            OpenClassrooms m'a permis de réaliser des applications avec React,
            Next.js et TypeScript. Mes projets personnels me permettent
            également d'explorer Python, C# et l'automatisation.
          </p>
          <div className="actions">
            <Link href="/formations" className="button secondary">
              Mon parcours ↗
            </Link>
            <Link href="/cv" className="button primary">
              Mon CV ↗
            </Link>
          </div>
        </article>
        <aside className="panel">
          <p className="eyebrow">/ MA FAÇON DE TRAVAILLER</p>
          <div className="principle">
            <b>01</b>
            <div>
              <h3>Comprendre</h3>
              <p>Analyser le besoin et définir la structure.</p>
            </div>
          </div>
          <div className="principle">
            <b>02</b>
            <div>
              <h3>Construire</h3>
              <p>Développer une solution claire et maintenable.</p>
            </div>
          </div>
          <div className="principle">
            <b>03</b>
            <div>
              <h3>Vérifier</h3>
              <p>Tester les fonctionnalités et soigner l'accessibilité.</p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}