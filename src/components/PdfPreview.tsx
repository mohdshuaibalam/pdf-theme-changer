"use client";

interface PdfPreviewProps {
  url: string | null;
}

export default function PdfPreview({ url }: PdfPreviewProps) {
  if (!url) return null;

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-3 text-zinc-800 dark:text-zinc-200">
        Preview
      </h2>
      <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900">
        <iframe src={url} className="w-full h-[600px]" title="PDF Preview" />
      </div>
    </div>
  );
}
