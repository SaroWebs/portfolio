"use client";

import { ProjectCard } from "@/components/ProjectCard";
import { projects, siteCopy } from "@/lib/data";
import { useMemo, useState } from "react";

export default function ProjectsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTech, setSelectedTech] = useState<string | null>(null);

  const technologies = useMemo(() => {
    const techSet = new Set<string>();
    projects.forEach((project) => project.technologies.forEach((tech) => techSet.add(tech)));
    return Array.from(techSet).sort();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesTech = selectedTech
        ? project.technologies.some((tech) => tech === selectedTech)
        : true;
      const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesTech && matchesSearch;
    });
  }, [searchTerm, selectedTech]);

  return (
    <main className="section-padding min-h-screen bg-slate-50 dark:bg-slate-950">
      <div className="container space-y-10">
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Projects
          </p>
          <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
            {siteCopy.projectsPage.heading}
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-300">
            {siteCopy.projectsPage.body}
          </p>
          <div className="flex flex-wrap gap-4">
            <input
              type="search"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full max-w-sm rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:ring-blue-500/40"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTech(null)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                !selectedTech
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-600 dark:bg-slate-900 dark:text-slate-300"
              }`}
            >
              All
            </button>
            {technologies.map((tech) => (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                  selectedTech === tech
                    ? "border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-500/10 dark:text-blue-200"
                    : "border-slate-200 bg-white text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                }`}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.title}
              className="rounded-3xl border border-slate-100 bg-white p-6 shadow-lg shadow-blue-500/5 dark:border-slate-800 dark:bg-slate-900"
            >
              <ProjectCard
                project={project}
                className="border-0 bg-transparent p-0 shadow-none hover:translate-y-0 dark:bg-transparent"
              />
              {project.caseStudy && (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                      {siteCopy.projectsPage.labels.problem}
                    </h3>
                    <p className="mt-2 text-slate-700 dark:text-slate-300">
                      {project.caseStudy.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                      {siteCopy.projectsPage.labels.solution}
                    </h3>
                    <p className="mt-2 text-slate-700 dark:text-slate-300">
                      {project.caseStudy.solution}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                      {siteCopy.projectsPage.labels.impact}
                    </h3>
                    <p className="mt-2 text-slate-700 dark:text-slate-300">
                      {project.caseStudy.impact}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
                      {siteCopy.projectsPage.labels.role}
                    </h3>
                    <p className="mt-2 text-slate-700 dark:text-slate-300">
                      {project.caseStudy.role}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.caseStudy.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

