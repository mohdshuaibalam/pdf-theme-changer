"use client";

import { useCallback } from "react";
import { useDropzone } from "react-dropzone";

interface PdfUploaderProps {
  onFileSelect: (file: File) => void;
  currentFile: File | null;
}

export default function PdfUploader({
  onFileSelect,
  currentFile,
}: PdfUploaderProps) {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      const file = acceptedFiles[0];
      if (file && file.type === "application/pdf") {
        onFileSelect(file);
      }
    },
    [onFileSelect]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"] },
    maxFiles: 1,
    multiple: false,
  });

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-all duration-200 ${
        isDragActive
          ? "border-blue-500 bg-blue-50 dark:bg-blue-950/30"
          : currentFile
            ? "border-green-500 bg-green-50 dark:bg-green-950/30"
            : "border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500"
      }`}
    >
      <input {...getInputProps()} />
      {currentFile ? (
        <div>
          <div className="text-4xl mb-3">📄</div>
          <p className="font-medium text-green-700 dark:text-green-400">
            {currentFile.name}
          </p>
          <p className="text-sm text-zinc-500 mt-1">
            {(currentFile.size / 1024).toFixed(1)} KB — click or drop to replace
          </p>
        </div>
      ) : (
        <div>
          <div className="text-4xl mb-3">📁</div>
          <p className="font-medium text-zinc-700 dark:text-zinc-300">
            {isDragActive
              ? "Drop your PDF here..."
              : "Drag & drop a PDF, or click to browse"}
          </p>
          <p className="text-sm text-zinc-500 mt-1">Only .pdf files accepted</p>
        </div>
      )}
    </div>
  );
}
