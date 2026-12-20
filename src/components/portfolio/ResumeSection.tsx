export default function ResumeSection() {
  return (
    <section
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      id="resume"
    >
      <div className="grid items-center gap-8 rounded-[2rem] border border-line bg-surface/60 p-6 backdrop-blur-xl sm:p-9 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-accent">
            MY RESUME
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            My experience, <span className="text-accent">on one page.</span>
          </h2>

          <p className="mt-4 max-w-xl text-sm leading-7 text-ink/65">
            View my resume online or download a PDF copy.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <a
            className="cursor-pointer rounded-xl bg-accent px-5 py-3 text-center text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:brightness-110"
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            View resume ↗
          </a>

          <a
            className="cursor-pointer rounded-xl border border-line px-5 py-3 text-center text-sm font-semibold text-ink transition hover:border-accent/50 hover:text-accent"
            href="/resume.pdf"
            download="Sumit-Badhai-Resume.pdf"
          >
            Download PDF ↓
          </a>
        </div>
      </div>
    </section>
  );
}