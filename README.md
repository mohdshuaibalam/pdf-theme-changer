# PDF Theme Changer

A simple web app that lets you change the look of your PDF files. Upload a resume or any PDF, pick a color theme, and download the styled version. That's it.

## What it does

- Drag and drop (or browse) to upload a PDF
- Choose from 8 built-in themes — Dark Mode, Sepia, Ocean Blue, Forest Green, Rose, Solarized, Clean White, Amber Terminal
- Hit "Apply Theme" and it changes the background color and text color of your PDF
- Preview the original vs themed version side by side
- Download the result

The PDF processing happens server-side using pdf-lib. It parses the content streams, swaps out color operators, and draws the new background behind existing content.

## Tech stack

- Next.js 16
- React 19
- pdf-lib for PDF manipulation
- react-dropzone for file uploads
- Tailwind CSS 4

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## How it works under the hood

When you apply a theme, the app sends your PDF to an API route that:

1. Loads the PDF and decompresses page content streams
2. Finds all color-setting operators (rgb, grayscale, cmyk) and replaces them with the theme's text color
3. Prepends a full-page background rectangle behind everything
4. Returns the modified PDF

No external services, no file storage — everything runs locally on the server.

## Project structure

```
src/
  app/
    page.tsx          — main page, handles upload + preview + download flow
    layout.tsx        — root layout
    api/transform/    — PDF processing endpoint
  components/
    PdfUploader.tsx   — drag-and-drop file upload
    ThemeSelector.tsx  — theme grid with previews
    PdfPreview.tsx    — iframe-based PDF viewer
  lib/
    themes.ts         — theme definitions (colors, names, descriptions)
```
