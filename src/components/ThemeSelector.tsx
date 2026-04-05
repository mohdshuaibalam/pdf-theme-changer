"use client";

import { themes, PdfTheme } from "@/lib/themes";

interface ThemeSelectorProps {
  selectedTheme: PdfTheme | null;
  onSelect: (theme: PdfTheme) => void;
}

export default function ThemeSelector({
  selectedTheme,
  onSelect,
}: ThemeSelectorProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-zinc-800 dark:text-zinc-200">
        Choose a Theme
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {themes.map((theme) => (
          <button
            key={theme.id}
            onClick={() => onSelect(theme)}
            className={`rounded-xl p-4 text-left transition-all duration-200 border-2 ${
              selectedTheme?.id === theme.id
                ? "border-blue-500 ring-2 ring-blue-200 dark:ring-blue-800"
                : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-300 dark:hover:border-zinc-600"
            }`}
          >
            <div
              className="w-full h-16 rounded-lg mb-3 flex items-center justify-center text-xs font-mono"
              style={{
                backgroundColor: theme.preview.bg,
                color: theme.preview.fg,
                border: "1px solid rgba(128,128,128,0.2)",
              }}
            >
              Aa Bb Cc
            </div>
            <p className="font-medium text-sm text-zinc-800 dark:text-zinc-200">
              {theme.name}
            </p>
            <p className="text-xs text-zinc-500 mt-0.5">{theme.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
