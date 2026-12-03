import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import PrintButton from "@/components/PrintButton";
import {
  profile,
  skills,
  projects,
  education,
  experience,
} from "@/lib/portfolio";
export const metadata: Metadata = { title: "Curriculum vitae" };
export default function CV() {
  return (
    <>
      <div className="printHide">
        <PageIntro
          label="05 / CURRICULUM VITAE"
          title="Mon CV"
          description="Retrouvez mon profil, mes compétences, mon parcours et mes principales réalisations."
        />
        <div className="actions cvActions">
          {profile.cvPdf ? (
            <a className="button primary" href={profile.cvPdf} download>
              Télécharger mon CV PDF ↓
            </a>
          ) : (
            <PrintButton />
          )}
        </div>
      </div>
      <article className="resume panel">
        <div className="resumeHead">
          <div>
            <h2>{profile.name}</h2>
            <p className="accent">{profile.title}</p>
          </div>
          <div>
            {profile.email && (
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
            )}
            {profile.github && <a href={profile.github}>GitHub</a>}
            {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
          </div>
        </div>
        <p>{profile.intro}</p>
        <section>
          <h3>Compétences techniques</h3>
          <div className="resumeSkills">
            {skills.map((s) => (
              <div key={s.id}>
                <b>{s.title}</b>
                <p>{s.items.join(" · ")}</p>
              </div>
            ))}
          </div>
        </section>
        {experience.length > 0 && (
          <section>
            <h3>Expériences professionnelles</h3>
            {experience.map((e, i) => (
              <div className="resumeEntry" key={i}>
                <b>
                  {e.title} — {e.organization}
                </b>
                <span>{e.period}</span>
                <p>{e.detail}</p>
              </div>
            ))}
          </section>
        )}
        <section>
          <h3>Formations et diplômes</h3>
          {education.map((e, i) => (
            <div className="resumeEntry" key={i}>
              <b>
                {e.title} — {e.school}
              </b>
              <span>{e.period}</span>
              <p>
                {e.status}. {e.detail}
              </p>
            </div>
          ))}
        </section>
        <section>
          <h3>Projets sélectionnés</h3>
          {projects.slice(0, 4).map((p) => (
            <div className="resumeEntry" key={p.slug}>
              <b>
                {p.name} — {p.role}
              </b>
              <p>
                {p.summary} <span>({p.stack.join(", ")})</span>
              </p>
            </div>
          ))}
        </section>
      </article>
    </>
  );
}