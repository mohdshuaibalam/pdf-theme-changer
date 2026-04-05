export interface PdfTheme {
  id: string;
  name: string;
  description: string;
  background: { r: number; g: number; b: number };
  text: { r: number; g: number; b: number };
  preview: { bg: string; fg: string };
}

export const themes: PdfTheme[] = [
  {
    id: "dark",
    name: "Dark Mode",
    description: "Dark background with light text",
    background: { r: 30, g: 30, b: 30 },
    text: { r: 220, g: 220, b: 220 },
    preview: { bg: "#1e1e1e", fg: "#dcdcdc" },
  },
  {
    id: "sepia",
    name: "Sepia",
    description: "Warm, vintage paper look",
    background: { r: 244, g: 232, b: 211 },
    text: { r: 90, g: 60, b: 30 },
    preview: { bg: "#f4e8d3", fg: "#5a3c1e" },
  },
  {
    id: "ocean",
    name: "Ocean Blue",
    description: "Cool blue tones, easy on eyes",
    background: { r: 22, g: 33, b: 62 },
    text: { r: 173, g: 216, b: 230 },
    preview: { bg: "#16213e", fg: "#add8e6" },
  },
  {
    id: "forest",
    name: "Forest Green",
    description: "Natural green tones",
    background: { r: 20, g: 40, b: 20 },
    text: { r: 180, g: 220, b: 180 },
    preview: { bg: "#142814", fg: "#b4dcb4" },
  },
  {
    id: "rose",
    name: "Rose",
    description: "Soft pink tones",
    background: { r: 50, g: 20, b: 30 },
    text: { r: 240, g: 190, b: 200 },
    preview: { bg: "#32141e", fg: "#f0bec8" },
  },
  {
    id: "solarized",
    name: "Solarized",
    description: "Popular dev theme",
    background: { r: 0, g: 43, b: 54 },
    text: { r: 131, g: 148, b: 150 },
    preview: { bg: "#002b36", fg: "#839496" },
  },
  {
    id: "light",
    name: "Clean White",
    description: "Bright, high-contrast white",
    background: { r: 255, g: 255, b: 255 },
    text: { r: 20, g: 20, b: 20 },
    preview: { bg: "#ffffff", fg: "#141414" },
  },
  {
    id: "amber",
    name: "Amber Terminal",
    description: "Retro amber on black",
    background: { r: 10, g: 10, b: 10 },
    text: { r: 255, g: 176, b: 0 },
    preview: { bg: "#0a0a0a", fg: "#ffb000" },
  },
];
