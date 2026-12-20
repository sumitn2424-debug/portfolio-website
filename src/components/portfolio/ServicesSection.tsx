const services = [
  {
    number: "01",
    icon: "⌘",
    title: "Websites & landing pages",
    description:
      "Responsive websites that clearly explain your service and make it easy for people to contact you.",
    tools: ["Next.js", "Responsive UI"],
  },
  {
    number: "02",
    icon: "▦",
    title: "Web apps & dashboards",
    description:
      "Practical web applications with clear screens, useful workflows, and organized data.",
    tools: ["React", "TypeScript"],
  },
  {
    number: "03",
    icon: "↗",
    title: "APIs & integrations",
    description:
      "Backend APIs and integrations that help your app and its data work together.",
    tools: ["Node.js", "PostgreSQL"],
  },
];

export default function ServicesSection() {
  return (
    <section
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      id="services"
    >
      <p className="text-xs font-semibold tracking-[0.2em] text-accent">
        HOW I CAN HELP
      </p>

      <div className="mt-4 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <h2 className="max-w-2xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          Good work starts with a{" "}
          <span className="text-accent">clear idea.</span>
        </h2>

        <p className="max-w-md text-sm leading-7 text-ink/65">
          From the first sketch to the final details, I can help build a useful
          digital product.
        </p>
      </div>

      <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <article
            className="rounded-3xl border border-line bg-surface/70 p-6 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-accent/40"
            key={service.number}
          >
            <div className="flex items-center justify-between">
              <span className="grid size-11 place-items-center rounded-2xl bg-accent/10 text-xl text-accent">
                {service.icon}
              </span>
              <span className="font-mono text-xs text-ink/40">
                {service.number}
              </span>
            </div>

            <h3 className="mt-7 text-lg font-semibold text-ink">
              {service.title}
            </h3>

            <p className="mt-3 text-sm leading-7 text-ink/65">
              {service.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {service.tools.map((tool) => (
                <span
                  className="rounded-full border border-line px-3 py-1.5 text-xs text-ink/70"
                  key={tool}
                >
                  {tool}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}