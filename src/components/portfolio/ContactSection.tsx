import SocialLinks from "./SocialLinks";
export default function ContactSection() {
  return (
    <section className="relative isolate overflow-hidden border-y border-line bg-surface/40 px-4 py-16 text-center sm:py-20" id="contact">
      <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-3xl" />

      <p className="text-xs font-semibold tracking-[0.2em] text-accent">
        HAVE A PROJECT IN MIND?
      </p>

      <h2 className="mx-auto mt-4 max-w-3xl text-4xl font-bold tracking-tight text-ink sm:text-5xl">
        Let&apos;s make something{" "}
        <span className="text-accent">worth using.</span>
      </h2>

      <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-ink/65">
        Tell me what you&apos;re working on. I&apos;d love to hear about it.
      </p>

      <a
        className="mt-7 inline-flex cursor-pointer items-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition duration-200 hover:-translate-y-1 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        href="mailto:sumitn2424@gmail.com?subject=Portfolio%20project%20enquiry"
      >
        Email me <span aria-hidden="true">↗</span>
      </a>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 text-xs text-ink/65 sm:flex-row sm:gap-6">
        <a
          className="transition-colors hover:text-accent"
          href="mailto:sumitn2424@gmail.com"
        >
          sumitn2424@gmail.com
        </a>

        <a
          className="transition-colors hover:text-accent"
          href="https://wa.me/918218768412"
          target="_blank"
          rel="noreferrer"
        >
          WhatsApp: +91 82187 68412 ↗
        </a>
      </div>
      <SocialLinks />
    </section>
  );
}