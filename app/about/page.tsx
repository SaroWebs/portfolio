import { personalData, experience, siteCopy } from "@/lib/data";

export default function AboutPage() {
  return (
    <main className="section-padding min-h-screen bg-white dark:bg-slate-950">
      <div className="container space-y-12">
        <header className="grid gap-10 lg:grid-cols-[3fr_2fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-600">
              About Sarowar
            </p>
            <h1 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white">
              {siteCopy.aboutPage.heading}
            </h1>
            <p className="mt-6 text-lg text-slate-600 dark:text-slate-300">
              {personalData.summary} {siteCopy.aboutPage.intro}
            </p>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              {siteCopy.aboutPage.philosophy}
            </p>
          </div>
          <div className="relative flex aspect-square items-center justify-center rounded-3xl border border-slate-100 bg-gradient-to-br from-blue-600 via-indigo-500 to-purple-600 text-6xl font-bold text-white shadow-2xl shadow-blue-500/30 dark:border-slate-800">
            SA
            <span className="absolute bottom-6 text-sm font-semibold tracking-widest">
              Guwahati · Assam
            </span>
          </div>
        </header>
        <section className="grid gap-6 md:grid-cols-3">
          {siteCopy.aboutPage.milestones.map((milestone) => (
            <div
              key={milestone.year}
              className="rounded-3xl border border-slate-100 bg-slate-50/70 p-6 shadow-lg shadow-blue-500/5 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <p className="text-sm font-semibold text-blue-600">{milestone.year}</p>
              <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
                {milestone.title}
              </h2>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                {milestone.description}
              </p>
            </div>
          ))}
        </section>
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Journey</h2>
          <div className="space-y-6 rounded-3xl border border-slate-100 bg-slate-50/70 p-6 shadow-lg shadow-blue-500/5 dark:border-slate-800 dark:bg-slate-900/60">
            {experience.map((role) => (
              <div key={role.company} className="border-b border-slate-200 pb-4 last:border-none dark:border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
                      {role.company}
                    </h3>
                    <p className="text-sm font-medium text-blue-600">{role.position}</p>
                  </div>
                  <div className="text-sm text-slate-500 dark:text-slate-300">
                    {role.period} · {role.duration}
                  </div>
                </div>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-slate-300">
                  {role.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

