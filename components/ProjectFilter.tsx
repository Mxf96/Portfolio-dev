"use client";
import { useState } from "react";
import { projects } from "@/lib/portfolio";
import ProjectCard from "./ProjectCard";
const filters = ["Tous", "Web", "Logiciel", "Automatisation"];
export default function ProjectFilter() {
  const [filter, setFilter] = useState("Tous");
  const filtered = projects.filter(
    (p) => filter === "Tous" || p.category === filter,
  );
  return (
    <>
      <div className="filterBar" aria-label="Filtrer les projets">
        {filters.map((f) => (
          <button
            type="button"
            key={f}
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <p className="resultCount" aria-live="polite">
        {filtered.length} projet{filtered.length > 1 ? "s" : ""}
      </p>
      <div className="projectGrid">
        {filtered.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </>
  );
}