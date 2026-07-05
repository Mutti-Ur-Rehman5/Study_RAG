import fs from "fs/promises";
import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";
import officeParser from "officeparser";

export const parseDocument = async (filePath, fileType) => {
  switch (fileType) {
    case "pdf":
      return parsePdf(filePath);
    case "docx":
      return parseDocx(filePath);
    case "pptx":
      return parsePptx(filePath);
    default:
      throw new Error(`Unsupported file type: ${fileType}`);
  }
};

const parsePdf = async (filePath) => {
  const buffer = await fs.readFile(filePath);
  const parser = new PDFParse({ data: buffer });

  try {
    const data = await parser.getText();

    const pages = [];
    if (data.pages?.length) {
      data.pages.forEach((page, i) => {
        const trimmed = page.text?.trim();
        if (trimmed) pages.push({ text: trimmed, pageNumber: i + 1 });
      });
    }

    if (pages.length === 0 && data.text?.trim()) {
      pages.push({ text: data.text.trim(), pageNumber: 1 });
    }

    return pages;
  } finally {
    // always release the parser's internal resources
    await parser.destroy();
  }
};

const parseDocx = async (filePath) => {
  const result = await mammoth.extractRawText({ path: filePath });
  return [{ text: result.value.trim(), pageNumber: 1 }];
};

const parsePptx = async (filePath) => {
  const ast = await officeParser.parseOffice(filePath);

  // ast.to("text") returns a plain-text version of the parsed document
  const text = (await ast.to?.("text")) || ast.toText?.() || "";

  const slides = text
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter(Boolean);

  if (slides.length === 0) {
    return [{ text: text.trim(), pageNumber: 1 }];
  }

  return slides.map((slideText, i) => ({
    text: slideText,
    pageNumber: i + 1,
  }));
};