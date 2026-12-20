import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sumit Badhai — Full-Stack Developer",
  description:
    "Portfolio of Sumit Badhai: freelance web development, selected projects, and contact information.",
};

const themeInitScript = `
  (() => {
    try {
      const mode = localStorage.getItem("sb-theme-mode") || "system";
      const accent = localStorage.getItem("sb-theme-accent") || "mint";
      document.documentElement.dataset.mode = mode;
      document.documentElement.dataset.accent = accent;
    } catch {
      document.documentElement.dataset.mode = "system";
      document.documentElement.dataset.accent = "mint";
    }
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>

      <body className="min-h-screen bg-page text-ink antialiased">
        {children}
      </body>
    </html>
  );
}