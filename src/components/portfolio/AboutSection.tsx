const principles = [
  "Clear communication",
  "Thoughtful problem solving",
  "Always learning",
];

export default function AboutSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8" id="about">
      <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-start">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-accent">
            A LITTLE ABOUT ME
          </p>

          <h2 className="mt-4 text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            Curious mind.
            <br />
            Careful <span className="text-accent">builder.</span>
          </h2>
        </div>

        <div>
          <p className="text-base leading-8 text-ink/70">
            I&apos;m Sumit Badhai, a developer growing my freelance practice. I
            enjoy turning ideas into straightforward web experiences and care
            about understandable code, natural-feeling interfaces, and solving
            real problems.
          </p>

          <p className="mt-4 text-sm leading-7 text-ink/60">
            I&apos;m currently building a College ERP platform and learning
            through hands-on projects.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {principles.map((principle, index) => (
              <span
                className="rounded-full border border-line bg-surface/60 px-4 py-2 text-xs text-ink/75"
                key={principle}
              >
                <span className="mr-2 font-mono text-accent">
                  0{index + 1}
                </span>
                {principle}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}