import ThemeControls from "./ThemeControls";

const links = [
  { href: "#work", label: "Projects" },
  { href: "#resume", label: "Resume" },
  { href: "#about", label: "About" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          className="shrink-0 text-lg font-extrabold tracking-tight text-ink"
          href="#home"
          aria-label="Sumit Badhai, home"
        >
          Sumit<span className="text-accent">.</span>
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-7 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              className="text-sm text-ink/70 transition-colors hover:text-accent"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeControls />
          <a
            className="rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 hover:brightness-110"
            href="#contact"
          >
            Let&apos;s talk ↗
          </a>
        </div>

        <details className="relative md:hidden">
          <summary className="cursor-pointer list-none rounded-lg border border-line bg-surface px-3 py-2 text-sm text-ink">
            Menu <span aria-hidden="true">⌄</span>
          </summary>

          <div className="absolute right-0 top-12 flex min-w-64 flex-col gap-4 rounded-2xl border border-line bg-surface p-4 shadow-2xl">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.href}
                  className="text-sm text-ink/80 hover:text-accent"
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}

              <a className="text-sm text-ink/80 hover:text-accent" href="#services">
                Services
              </a>

              <a className="text-sm text-ink/80 hover:text-accent" href="#contact">
                Contact ↗
              </a>
            </nav>

            <ThemeControls />
          </div>
        </details>
      </div>
    </header>
  );
}