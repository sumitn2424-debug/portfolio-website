import { projects } from "@/data/projects";

export default function ProjectsSection() {
  return (
    <section className="border-y border-line bg-surface/30" id="work">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-accent">
          SELECTED WORK
        </p>

        <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Building things that <span className="text-accent">matter.</span>
          </h2>
          <p className="max-w-md text-sm leading-7 text-ink/65">
            A few projects I&apos;m working on and the technologies behind them.
          </p>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <article
              className="overflow-hidden rounded-3xl border border-line bg-surface/70 transition duration-300 hover:-translate-y-1 hover:border-accent/40"
              key={project.number}
            >
              <div className="relative flex min-h-56 items-center justify-center overflow-hidden bg-gradient-to-br from-accent/15 via-surface to-surface">
                <span className="absolute left-5 top-5 font-mono text-xs text-ink/50">
                  PROJECT {project.number}
                </span>
                <span className="absolute right-5 top-5 rounded-full border border-line bg-page/50 px-3 py-1 text-xs text-ink/70">
                  {project.status}
                </span>

                <div className="grid size-28 place-items-center rounded-[2rem] border border-accent/30 bg-accent/10 text-3xl font-bold text-accent shadow-2xl shadow-accent/10 transition duration-300 hover:rotate-3">
                  {project.number}
                </div>

                <span className="absolute bottom-5 left-5 text-xs tracking-widest text-ink/50">
                  {project.category}
                </span>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="text-xl font-semibold text-ink">
                  {project.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-ink/65">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      className="rounded-full border border-line px-3 py-1.5 text-xs text-ink/70"
                      key={technology}
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}