export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-xs text-ink/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
      <a
        className="text-base font-extrabold tracking-tight text-ink"
        href="#home"
        aria-label="Back to top"
      >
        Sumit<span className="text-accent">.</span>
      </a>

      <p>Designed and built with care by Sumit Badhai</p>

      <a className="transition-colors hover:text-accent" href="#home">
        Back to top ↑
      </a>
    </footer>
  );
}