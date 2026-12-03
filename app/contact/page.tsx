import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import { profile } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Contact",
};

export default function Contact() {
  const contacts = [
    {
      label: "E-mail professionnel",
      value: profile.email,
      href: `mailto:${profile.email}`,
      detail: "Échanger à propos d’un projet ou d’une opportunité.",
      external: false,
    },
    {
      label: "GitHub",
      value: profile.github,
      href: profile.github,
      detail: "Consulter mes dépôts et réalisations techniques.",
      external: true,
    },
    {
      label: "LinkedIn",
      value: profile.linkedin,
      href: profile.linkedin,
      detail: "Retrouver mon parcours professionnel.",
      external: true,
    },
  ];

  return (
    <>
      <PageIntro
        label="06 / CONTACT"
        title="Échangeons"
        description="Une opportunité professionnelle, un projet ou une question sur mes réalisations ?"
      />

      <div className="contactGrid">
        {contacts.map((c, i) => (
          <article className="panel contactCard" key={c.label}>
            <span className="eyebrow">/ 0{i + 1}</span>

            <h2>{c.label}</h2>

            <p className="muted">{c.detail}</p>

            {c.value ? (
              <a
                className="textLink"
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noopener noreferrer" : undefined}
              >
                {c.label === "E-mail professionnel"
                  ? c.value
                  : `Voir mon profil ${c.label}`}{" "}
                ↗
              </a>
            ) : (
              <p className="status">Coordonnée à venir</p>
            )}
          </article>
        ))}
      </div>
    </>
  );
}