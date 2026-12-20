const socialLinks = [
  { name: "GitHub", url: "https://github.com/YOUR_GITHUB_USERNAME" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/YOUR_LINKEDIN_USERNAME" },
  { name: "Instagram", url: "https://www.instagram.com/YOUR_INSTAGRAM_USERNAME" },
];

export default function SocialLinks() {
  return (
    <div className="mt-8">
      <p className="mb-3 text-xs font-semibold tracking-[0.15em] text-ink/50">
        FIND ME ONLINE
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        {socialLinks.map((social) => (
          <a
            key={social.name}
            className="cursor-pointer rounded-full border border-line bg-surface/60 px-4 py-2 text-xs text-ink/75 transition hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent"
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {social.name} ↗
          </a>
        ))}
      </div>
    </div>
  );
}