import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-[1.1fr_0.9fr] md:py-24 lg:px-8"
    >
      <div className="max-w-2xl">
        <p className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/10 px-3 py-2 text-xs text-ink">
          <span className="size-2 animate-pulse rounded-full bg-accent" />
          Open for freelance projects
        </p>

        <p className="mb-4 mt-8 text-xs font-semibold tracking-[0.2em] text-accent">
          FULL-STACK DEVELOPER · INDIA
        </p>

        <h1 className="text-5xl font-bold leading-[1.08] tracking-[-0.055em] text-ink sm:text-6xl lg:text-7xl">
          I build digital experiences that{" "}
          <span className="text-accent">work.</span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-8 text-ink/70">
          Hey, I&apos;m <strong className="text-ink">Sumit Badhai</strong>. I
          build clean, dependable websites and web apps that turn ideas into
          useful digital products.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            className="cursor-pointer rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-accent/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href="#work"
          >
            Explore my work <span aria-hidden="true">↗</span>
          </a>

          <a
            className="cursor-pointer rounded-full border border-line bg-surface/60 px-5 py-3 text-sm font-semibold text-ink transition duration-200 hover:-translate-y-1 hover:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            href="#contact"
          >
            Get in touch
          </a>
        </div>

        <p className="mt-10 text-xs text-ink/50">
          React <span className="text-accent">·</span> Next.js{" "}
          <span className="text-accent">·</span> TypeScript{" "}
          <span className="text-accent">·</span> Node.js
        </p>
      </div>

      <div className="relative mx-auto w-full max-w-sm">
        <div className="absolute -inset-3 rounded-[2rem] bg-accent/15 blur-2xl" />

        <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line bg-surface shadow-2xl shadow-black/20">
          <Image
            src="/images/sumit.webp"
            alt="Sumit Badhai"
            fill
            priority
            sizes="(max-width: 768px) 85vw, 380px"
            className="object-cover object-[center_38%]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-2xl border border-white/15 bg-black/40 p-3 text-white backdrop-blur-xl">
            <span className="grid size-10 place-items-center rounded-full bg-accent font-bold text-accent-foreground">
              SB
            </span>

            <span>
              <strong className="block text-sm">Sumit Badhai</strong>
              <small className="text-white/70">Developer · Freelancer</small>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}