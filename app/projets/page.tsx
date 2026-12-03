import type { Metadata } from "next";
import PageIntro from "@/components/PageIntro";
import ProjectFilter from "@/components/ProjectFilter";
export const metadata: Metadata = { title: "Projets" };
export default function Projects() {
  return (
    <>
      <PageIntro
        label="03 / RÉALISATIONS"
        title="Mes projets"
        description="Une sélection de projets de formation, applications personnelles, extensions et automatisations."
      />
      <ProjectFilter />
    </>
  );
}