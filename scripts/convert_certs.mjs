// Convert certificate PDFs to WebP using pdfjs-dist + sharp, and extract text.
// Run with: node scripts/convert_certs.mjs
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const SRC = 'C:/Users/Sneha/OneDrive/Desktop/certification';
const OUT = 'C:/Users/Sneha/portfolio/public/images/certificates';
fs.mkdirSync(OUT, { recursive: true });

const pdfjs = require('pdfjs-dist/legacy/build/pdf.mjs');
const sharp = require('sharp');

const files = fs.readdirSync(SRC).filter(f => f.toLowerCase().endsWith('.pdf'));
const report = {};

for (const file of files) {
  const data = new Uint8Array(fs.readFileSync(path.join(SRC, file)));
  const doc = await pdfjs.getDocument({ data, useSystemFonts: true }).promise;
  let text = '';
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    text += tc.items.map(i => i.str).join(' ') + '\n';
  }
  const page = await doc.getPage(1);
  const viewport = page.getViewport({ scale: 3 });
  const canvas = { width: Math.ceil(viewport.width), height: Math.ceil(viewport.height), data: null };
  // pdfjs needs a canvas factory; use a raw render
  const renderTask = page.render({ canvasContext: null, viewport });
  // fallback: use page.render with a custom canvas via @napi-rs/canvas if available
  report[file] = { pages: doc.numPages, text: text.slice(0, 4000) };
  await doc.destroy();
}
fs.writeFileSync('C:/Users/Sneha/portfolio/scripts/cert_text.json', JSON.stringify(report, null, 2));
console.log('done text extraction');
