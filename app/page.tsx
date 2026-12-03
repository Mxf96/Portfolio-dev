import Link from "next/link";
import { profile, projects, skills } from "@/lib/portfolio";
import ProjectCard from "@/components/ProjectCard";
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="heroCopy">
          <p className="eyebrow">
            <span className="dot" /> PORTFOLIO / DÉVELOPPEMENT WEB
          </p>
          <h1>
            Du code.
            <br />
            Des idées.
            <br />
            <span className="accent">Des solutions.</span>
          </h1>
          <p className="heroName">
            {profile.name} — {profile.title}
          </p>
          <p className="heroIntro">{profile.intro}</p>
          {profile.availability && (
            <p className="availability">
              <span className="dot" /> {profile.availability}
            </p>
          )}
          <div className="actions">
            <Link className="button primary" href="/projets">
              Découvrir mes projets <span aria-hidden="true">↗</span>
            </Link>
            <Link className="button secondary" href="/cv">
              Consulter mon CV <span aria-hidden="true">↓</span>
            </Link>
          </div>
          <div className="socials">
            {profile.github && <a href={profile.github}>GitHub ↗</a>}
            {profile.linkedin && <a href={profile.linkedin}>LinkedIn ↗</a>}
          </div>
        </div>
        <div className="heroArt">
          <div className="codeWindow">
            <div className="codeTop">
              <span className="windowDots">
                <i />
                <i />
                <i />
              </span>
              <span>developer.ts</span>
              <span>TS</span>
            </div>
            <div className="codeBody" aria-label="Présentation technique">
              <div>
                <span className="lineNo">01</span>
                <span className="codeComment">// Du concept au produit</span>
              </div>
              <div>
                <span className="lineNo">02</span>
                <span className="codeKeyword">const</span> developer = {"{"}
              </div>
              <div>
                <span className="lineNo">03</span> &nbsp; frontEnd:{" "}
                <span className="codeString">'React / Next.js'</span>,
              </div>
              <div>
                <span className="lineNo">04</span> &nbsp; backEnd:{" "}
                <span className="codeString">'PHP / Node.js'</span>,
              </div>
              <div>
                <span className="lineNo">05</span> &nbsp; database:{" "}
                <span className="codeString">'SQL / Merise'</span>,
              </div>
              <div>
                <span className="lineNo">06</span> &nbsp; quality:{" "}
                <span className="codeString">'Tests & a11y'</span>,
              </div>
              <div>
                <span className="lineNo">07</span>
                {"}"};
              </div>
            </div>
            <div className="codeBottom">
              <span>
                <i /> Environnement de développement
              </span>
              <span>UTF-8</span>
            </div>
          </div>
          <div className="artCaption">
            <span>01 / APPROCHE</span>
            <span>CONCEVOIR. DÉVELOPPER. TESTER.</span>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="sectionHeading">
          <div>
            <p className="eyebrow">01 / SÉLECTION</p>
            <h2>
              Projets à découvrir<span className="accent">.</span>
            </h2>
          </div>
          <Link href="/projets" className="textLink">
            Tous les projets ↗
          </Link>
        </div>
        <div className="projectGrid">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
      </section>
      <section className="section">
        <div className="sectionHeading">
          <div>
            <p className="eyebrow">02 / EXPERTISE</p>
            <h2>
              Un profil polyvalent<span className="accent">.</span>
            </h2>
          </div>
          <Link className="textLink" href="/competences">
            Toutes les compétences ↗
          </Link>
        </div>
        <div className="skillGrid">
          {skills.slice(0, 4).map((s) => (
            <article className="skillCard" key={s.id}>
              <span className="eyebrow">/ {s.id}</span>
              <h3>{s.title}</h3>
              <p>{s.description}</p>
              <div className="tags">
                {s.items.map((i) => (
                  <span key={i}>{i}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="cta">
        <div>
          <p className="eyebrow">03 / CONTACT</p>
          <h2>
            Construisons la suite<span className="accent">.</span>
          </h2>
          <p>Un projet, une opportunité ou une question technique ?</p>
        </div>
        <Link href="/contact" className="button primary">
          Me contacter ↗
        </Link>
      </section>
    </>
  );
}