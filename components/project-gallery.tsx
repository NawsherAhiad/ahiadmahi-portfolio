"use client";

import { useState } from "react";
import { filters } from "./project-data";

export default function ProjectGallery({
  projects = [],
}: {
  projects?: Record<string, string>[];
}) {
  const [filter, setFilter] =
    useState<(typeof filters)[number]["value"]>("all");
  return (
    <>
      <div className="filters" aria-label="Filter projects" role="group">
        {filters.map((option) => (
          <button
            key={option.value}
            type="button"
            className={option.value === filter ? "active" : ""}
            aria-pressed={option.value === filter}
            onClick={() => setFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <div className="project-grid" key={filter}>
        {projects
          .filter((project) => filter === "all" || project.category === filter)
          .map((project, index) => (
            <article key={index} className="project">
              {project.photo && (
                <img
                  src={project.photo}
                  alt={project.title}
                  style={{ width: "100%" }}
                />
              )}
              <div className="project-top">
                <span className="project-mark">{project.mark}</span>
                <span className="kicker">{project.kicker}</span>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="stack">{project.stack}</div>
            </article>
          ))}
      </div>
    </>
  );
}
