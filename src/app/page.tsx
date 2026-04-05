"use client";

import { useState, useCallback } from "react";
import PdfUploader from "@/components/PdfUploader";
import ThemeSelector from "@/components/ThemeSelector";
import PdfPreview from "@/components/PdfPreview";
import { PdfTheme } from "@/lib/themes";

export default function Home() {
  const [file, setFile] = useState<File | null>(null);
  const [selectedTheme, setSelectedTheme] = useState<PdfTheme | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((f: File) => {
    setFile(f);
    setPreviewUrl(null);
    setError(null);
    const url = URL.createObjectURL(f);
    setOriginalUrl(url);
  }, []);

  const handleTransform = async () => {
    if (!file || !selectedTheme) return;

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("pdf", file);
      formData.append("themeId", selectedTheme.id);

      const res = await fetch("/api/transform", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Transform failed");
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setPreviewUrl(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!previewUrl || !file) return;
    const a = document.createElement("a");
    a.href = previewUrl;
    a.download = `themed-${file.name}`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
        <div className="max-w-5xl mx-auto px-6 py-5">
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
            PDF Theme Changer
          </h1>
          <p className="text-sm text-zinc-500 mt-1">
            Upload a PDF, pick a theme, and download the result
          </p>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8 space-y-8">
        <PdfUploader onFileSelect={handleFileSelect} currentFile={file} />

        {file && (
          <>
            <ThemeSelector
              selectedTheme={selectedTheme}
              onSelect={setSelectedTheme}
            />

            {selectedTheme && (
              <div className="flex items-center gap-4">
                <button
                  onClick={handleTransform}
                  disabled={loading}
                  className="px-6 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {loading ? "Processing..." : "Apply Theme"}
                </button>

                {previewUrl && (
                  <button
                    onClick={handleDownload}
                    className="px-6 py-3 bg-green-600 text-white font-medium rounded-xl hover:bg-green-700 transition-colors"
                  >
                    Download PDF
                  </button>
                )}
              </div>
            )}

            {error && (
              <div className="p-4 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {originalUrl && (
                <div>
                  <h2 className="text-lg font-semibold mb-3 text-zinc-800 dark:text-zinc-200">
                    Original
                  </h2>
                  <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700">
                    <iframe
                      src={originalUrl}
                      className="w-full h-[500px]"
                      title="Original PDF"
                    />
                  </div>
                </div>
              )}
              {previewUrl && (
                <div>
                  <h2 className="text-lg font-semibold mb-3 text-zinc-800 dark:text-zinc-200">
                    Themed
                  </h2>
                  <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700">
                    <iframe
                      src={previewUrl}
                      className="w-full h-[500px]"
                      title="Themed PDF"
                    />
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
