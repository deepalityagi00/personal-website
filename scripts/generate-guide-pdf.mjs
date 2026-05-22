import { execSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const docsDir = path.join(root, "docs");
const mdPath = path.join(docsDir, "PERSONAL-WEBSITE-GUIDE.md");
const htmlPath = path.join(docsDir, "PERSONAL-WEBSITE-GUIDE.html");
const pdfPath = path.join(docsDir, "PERSONAL-WEBSITE-GUIDE.pdf");
const desktopPdfPath = path.join(os.homedir(), "Desktop", "Deepali-Personal-Website-Guide.pdf");

const chromeCandidates = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
];

const chrome = chromeCandidates.find((candidate) => existsSync(candidate));

if (!chrome) {
  console.error(
    "Could not find Chrome, Chromium, or Edge. Install Google Chrome, then run again.",
  );
  process.exit(1);
}

mkdirSync(docsDir, { recursive: true });

const markdown = readFileSync(mdPath, "utf8");
const body = marked.parse(markdown);

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Deepali Personal Website Guide</title>
  <style>
    @page {
      size: A4;
      margin: 18mm;
    }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, Arial, sans-serif;
      max-width: 860px;
      margin: 0 auto;
      line-height: 1.55;
      color: #111827;
      font-size: 11pt;
      background: white;
    }
    h1 {
      font-size: 24pt;
      border-bottom: 3px solid #312e81;
      padding-bottom: 10px;
      margin: 0 0 16px;
      color: #111827;
    }
    h2 {
      font-size: 16pt;
      margin-top: 28px;
      color: #1f2937;
      page-break-after: avoid;
    }
    h3 {
      font-size: 12.5pt;
      margin-top: 20px;
      color: #1f2937;
    }
    p, li {
      color: #374151;
    }
    table {
      border-collapse: collapse;
      width: 100%;
      margin: 12px 0 20px;
      font-size: 10pt;
    }
    th, td {
      border: 1px solid #d1d5db;
      padding: 8px 10px;
      text-align: left;
      vertical-align: top;
    }
    th {
      background: #eef2ff;
      color: #111827;
    }
    code, pre {
      font-family: Menlo, Monaco, "SFMono-Regular", monospace;
      font-size: 9pt;
    }
    pre {
      background: #f8fafc;
      border: 1px solid #e5e7eb;
      padding: 12px;
      border-radius: 10px;
      white-space: pre-wrap;
    }
    code {
      background: #f3f4f6;
      padding: 2px 5px;
      border-radius: 5px;
    }
    ul, ol {
      padding-left: 22px;
    }
    hr {
      border: none;
      border-top: 1px solid #e5e7eb;
      margin: 28px 0;
    }
    .callout {
      border-left: 5px solid #4f46e5;
      background: #eef2ff;
      padding: 12px 14px;
      border-radius: 8px;
      margin: 12px 0 18px;
    }
    .diagram {
      margin: 16px 0 22px;
      border: 1px solid #d1d5db;
      border-radius: 14px;
      padding: 12px;
      background: #fcfcff;
      page-break-inside: avoid;
    }
    .small {
      font-size: 9.5pt;
      color: #6b7280;
    }
    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }
    .card {
      border: 1px solid #d1d5db;
      border-radius: 12px;
      padding: 12px;
      background: #fff;
    }
    svg {
      width: 100%;
      height: auto;
    }
  </style>
</head>
<body>${body}</body>
</html>`;

writeFileSync(htmlPath, html);

execSync(
  `"${chrome}" --headless --disable-gpu --no-pdf-header-footer --print-to-pdf="${pdfPath}" "file://${htmlPath}"`,
  { stdio: "inherit" },
);

copyFileSync(pdfPath, desktopPdfPath);

console.log(`Guide PDF written to ${pdfPath}`);
console.log(`Desktop copy written to ${desktopPdfPath}`);
