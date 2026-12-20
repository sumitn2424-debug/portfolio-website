
"use client";

import { useEffect, useSyncExternalStore } from "react";

const modes = ["system", "light", "dark"] as const;
const accents = ["mint", "blue", "violet", "coral"] as const;

type Mode = (typeof modes)[number];
type Accent = (typeof accents)[number];

const MODE_KEY = "sb-theme-mode";
const ACCENT_KEY = "sb-theme-accent";
const THEME_EVENT = "sb-theme-change";

const accentColors: Record<Accent, string> = {
  mint: "#9af2cc",
  blue: "#4b8dff",
  violet: "#a783ff",
  coral: "#ff927a",
};

// Subscribe to theme preference changes
function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

// Read saved theme mode
function getModeSnapshot(): Mode {
  const savedMode = localStorage.getItem(MODE_KEY);

  return modes.includes(savedMode as Mode)
    ? (savedMode as Mode)
    : "system";
}

// Read saved accent color
function getAccentSnapshot(): Accent {
  const savedAccent = localStorage.getItem(ACCENT_KEY);

  return accents.includes(savedAccent as Accent)
    ? (savedAccent as Accent)
    : "mint";
}

// Server-side defaults
function getServerMode(): Mode {
  return "system";
}

function getServerAccent(): Accent {
  return "mint";
}

// Update theme preferences
function changeMode(nextMode: Mode) {
  localStorage.setItem(MODE_KEY, nextMode);
  window.dispatchEvent(new Event(THEME_EVENT));
}

function changeAccent(nextAccent: Accent) {
  localStorage.setItem(ACCENT_KEY, nextAccent);
  window.dispatchEvent(new Event(THEME_EVENT));
}

export default function ThemeControls() {
  const mode = useSyncExternalStore(
    subscribe,
    getModeSnapshot,
    getServerMode
  );

  const accent = useSyncExternalStore(
    subscribe,
    getAccentSnapshot,
    getServerAccent
  );

  // Synchronize theme preferences with the DOM
  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
    document.documentElement.setAttribute("data-accent", accent);
  }, [mode, accent]);

  return (
    <div className="flex items-center gap-3 rounded-full border border-line bg-surface px-3 py-2">
      <label className="sr-only" htmlFor="theme-mode">
        Color mode
      </label>

      <select
        id="theme-mode"
        value={mode}
        onChange={(event) => changeMode(event.target.value as Mode)}
        className="cursor-pointer bg-transparent text-xs text-ink outline-none"
      >
        <option value="system">System</option>
        <option value="light">Light</option>
        <option value="dark">Dark</option>
      </select>

      <span aria-hidden="true" className="h-5 w-px bg-line" />

      <div
        className="flex items-center gap-1.5"
        aria-label="Accent color"
      >
        {accents.map((color) => (
          <button
            key={color}
            type="button"
            aria-label={`Use ${color} accent`}
            aria-pressed={accent === color}
            title={`${color} accent`}
            onClick={() => changeAccent(color)}
            className={`size-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
              accent === color
                ? "border-ink"
                : "border-transparent"
            }`}
            style={{ backgroundColor: accentColors[color] }}
          />
        ))}
      </div>
    </div>
  );
}
