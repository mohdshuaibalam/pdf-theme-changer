import { NextRequest, NextResponse } from "next/server";
import {
  PDFDocument,
  PDFName,
  PDFArray,
  PDFRef,
  PDFRawStream,
} from "pdf-lib";
import { themes } from "@/lib/themes";
import zlib from "zlib";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("pdf") as File | null;
    const themeId = formData.get("themeId") as string | null;

    if (!file || !themeId) {
      return NextResponse.json(
        { error: "Missing pdf file or themeId" },
        { status: 400 }
      );
    }

    const theme = themes.find((t) => t.id === themeId);
    if (!theme) {
      return NextResponse.json({ error: "Invalid theme" }, { status: 400 });
    }

    const pdfBytes = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const pages = pdfDoc.getPages();
    const context = pdfDoc.context;

    const bgR = (theme.background.r / 255).toFixed(4);
    const bgG = (theme.background.g / 255).toFixed(4);
    const bgB = (theme.background.b / 255).toFixed(4);
    const textR = (theme.text.r / 255).toFixed(4);
    const textG = (theme.text.g / 255).toFixed(4);
    const textB = (theme.text.b / 255).toFixed(4);

    for (const page of pages) {
      const { width, height } = page.getSize();
      const pageNode = page.node;

      // Decode existing content streams
      const contentsEntry = pageNode.get(PDFName.of("Contents"));
      let contentText = getPageContentText(context, contentsEntry);

      // Replace all color operators with theme text color
      contentText = replaceColors(contentText, textR, textG, textB);

      // Build new content: opaque background behind everything + modified content
      const bgContent = `q ${bgR} ${bgG} ${bgB} rg 0 0 ${width} ${height} re f Q\n`;
      const fullContent = bgContent + contentText;

      // Create new content stream and assign to page
      const newStreamBytes = Buffer.from(fullContent, "latin1");
      const newStreamRef = context.register(context.stream(newStreamBytes));
      pageNode.set(PDFName.of("Contents"), newStreamRef);
    }

    const modifiedPdfBytes = await pdfDoc.save();

    return new NextResponse(Buffer.from(modifiedPdfBytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="themed-${file.name}"`,
      },
    });
  } catch (error) {
    console.error("PDF transform error:", error);
    return NextResponse.json(
      { error: "Failed to process PDF" },
      { status: 500 }
    );
  }
}

function getPageContentText(context: any, contentsEntry: any): string {
  if (!contentsEntry) return "";

  if (contentsEntry instanceof PDFRef) {
    const stream = context.lookup(contentsEntry);
    return decodeStreamToText(stream);
  }

  if (contentsEntry instanceof PDFArray) {
    const parts: string[] = [];
    for (let i = 0; i < contentsEntry.size(); i++) {
      const entry = contentsEntry.get(i);
      const stream =
        entry instanceof PDFRef ? context.lookup(entry) : entry;
      parts.push(decodeStreamToText(stream));
    }
    return parts.join("\n");
  }

  // Direct stream object
  return decodeStreamToText(contentsEntry);
}

function decodeStreamToText(stream: any): string {
  if (!stream) return "";

  try {
    let bytes: Uint8Array;

    if (stream instanceof PDFRawStream) {
      const filter = stream.dict.get(PDFName.of("Filter"));
      const rawBytes = stream.contents;

      if (filter?.toString() === "/FlateDecode") {
        bytes = zlib.inflateSync(Buffer.from(rawBytes));
      } else if (!filter) {
        bytes = rawBytes;
      } else {
        // Unsupported compression - return raw content as-is
        bytes = rawBytes;
      }
    } else if (stream.contents) {
      bytes = stream.contents;
    } else {
      return "";
    }

    return Buffer.from(bytes).toString("latin1");
  } catch {
    return "";
  }
}

function replaceColors(
  content: string,
  r: string,
  g: string,
  b: string
): string {
  // Replace RGB fill color (e.g., "0 0 0 rg" → themed color)
  content = content.replace(
    /(\d+\.?\d*)\s+(\d+\.?\d*)\s+(\d+\.?\d*)\s+rg/g,
    `${r} ${g} ${b} rg`
  );

  // Replace RGB stroke color
  content = content.replace(
    /(\d+\.?\d*)\s+(\d+\.?\d*)\s+(\d+\.?\d*)\s+RG/g,
    `${r} ${g} ${b} RG`
  );

  // Replace grayscale fill ("0 g" = black) → switch to RGB
  content = content.replace(
    /(\d+\.?\d*)\s+g(?![a-zA-Z])/g,
    `${r} ${g} ${b} rg`
  );

  // Replace grayscale stroke → switch to RGB
  content = content.replace(
    /(\d+\.?\d*)\s+G(?![a-zA-Z])/g,
    `${r} ${g} ${b} RG`
  );

  // Replace CMYK fill → switch to RGB
  content = content.replace(
    /(\d+\.?\d*)\s+(\d+\.?\d*)\s+(\d+\.?\d*)\s+(\d+\.?\d*)\s+k/g,
    `${r} ${g} ${b} rg`
  );

  // Replace CMYK stroke → switch to RGB
  content = content.replace(
    /(\d+\.?\d*)\s+(\d+\.?\d*)\s+(\d+\.?\d*)\s+(\d+\.?\d*)\s+K/g,
    `${r} ${g} ${b} RG`
  );

  return content;
}
