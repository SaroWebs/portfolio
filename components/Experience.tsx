import { experience, siteCopy } from "@/lib/data";
import { FiAward, FiClock } from "react-icons/fi";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding bg-white dark:bg-slate-950">
      <div className="container">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              Experience
            </p>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              {siteCopy.experience.heading}
            </h2>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-200">
            <FiAward /> 10+ Years
          </span>
        </div>
        <div className="relative space-y-8 border-l border-slate-200 pl-8 dark:border-slate-800">
          {experience.map((role, index) => (
            <div
              key={`${role.company}-${role.period}`}
              className="relative rounded-3xl border border-slate-100 bg-slate-50/60 p-6 shadow-lg shadow-blue-500/5 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <span className="absolute -left-[42px] flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-semibold text-blue-600 shadow-md dark:bg-slate-900 dark:text-blue-300">
                {index + 1}
              </span>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                    {role.position}
                  </h3>
                  <p className="text-sm font-medium text-blue-600">{role.company}</p>
                </div>
                <div className="flex flex-col items-end text-sm text-slate-500 dark:text-slate-300">
                  <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-slate-200">
                    <FiClock />
                    {role.period}
                  </span>
                  <span>{role.duration}</span>
                </div>
              </div>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-600 dark:text-slate-300">
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {role.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 shadow-sm dark:bg-slate-800 dark:text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

