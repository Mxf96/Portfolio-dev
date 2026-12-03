import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import CertificationViewer from "@/components/CertificationViewer";
import { education } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Formations et diplômes",
};

export default function Education() {
  return (
    <>
      <PageIntro
        label="04 / PARCOURS"
        title="Formations et diplômes"
        description="Mon parcours de formation et les qualifications acquises au fil de mes apprentissages."
      />

      <div className="timeline">
        {education.map((e, i) => (
          <article className="timelineItem" key={i}>
            <div className="timelineDate">{e.period}</div>

            <div className="panel">
              <p className="eyebrow">{e.school}</p>

              <h2>{e.title}</h2>

              <span className="status">{e.status}</span>

              <p className="muted">{e.detail}</p>

              {e.credential && (
                <a className="textLink" href={e.credential}>
                  Consulter le justificatif ↗
                </a>
              )}

              {e.certificationImage && (
                <CertificationViewer
                  image={e.certificationImage}
                  title={e.title}
                />
              )}
            </div>
          </article>
        ))}
      </div>
    </>
  );
}