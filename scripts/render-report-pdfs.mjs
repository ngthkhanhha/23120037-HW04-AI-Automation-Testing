import { mkdir, readFile, copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { marked } from 'marked';
import { chromium } from '@playwright/test';

const jobs = [
  ['reports/Main_Report.md', 'Main_Report.pdf', 'HW04 Automation Testing Report'],
  ['docs/AI_Audit.md', 'AI_Audit.pdf', 'HW04 AI Audit Report'],
  ['docs/AI_Critique.md', 'AI_Critique.pdf', 'HW04 AI Critique']
];
const outDir = resolve('output/pdf');
await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
try {
  for (const [source, filename, title] of jobs) {
    const markdown = await readFile(resolve(source), 'utf8');
    const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title}</title><style>
      @page { size: A4; margin: 18mm 17mm 19mm; }
      * { box-sizing: border-box; }
      body { font-family: Arial, "Segoe UI", sans-serif; font-size: 10pt; line-height: 1.48; color: #1d2939; }
      h1 { color: #123b63; font-size: 22pt; border-bottom: 2px solid #1d70a2; padding-bottom: 7pt; margin: 0 0 18pt; }
      h2 { color: #17527d; font-size: 15pt; margin: 20pt 0 7pt; break-after: avoid; }
      h3 { color: #17527d; font-size: 12pt; margin: 15pt 0 6pt; break-after: avoid; }
      p { margin: 5pt 0 9pt; orphans: 3; widows: 3; break-inside: avoid; }
      ul, ol { padding-left: 20pt; margin: 5pt 0 10pt; }
      li { margin: 2pt 0; break-inside: avoid; }
      table { border-collapse: collapse; width: 100%; margin: 9pt 0 13pt; font-size: 8.4pt; break-inside: auto; }
      tr { break-inside: avoid; }
      th { background: #e8f1f7; color: #173c5a; text-align: left; }
      th, td { border: 0.6pt solid #b8c8d4; padding: 5pt 6pt; vertical-align: top; overflow-wrap: anywhere; }
      code { font-family: Consolas, monospace; font-size: 8.5pt; background: #f0f3f6; padding: 1pt 2pt; }
      a { color: #075d93; text-decoration: none; }
      blockquote { border-left: 3px solid #6b9cbc; padding-left: 10pt; color: #475467; margin: 8pt 0; }
      hr { border: 0; border-top: 1px solid #d0d9e0; margin: 15pt 0; }
      img { max-width: 100%; }
      strong { color: #172b40; }
    </style></head><body>${marked.parse(markdown)}</body></html>`;
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'load' });
    await page.setViewportSize({ width: 794, height: 1123 });
    await page.emulateMedia({ media: 'print' });
    await page.screenshot({ path: resolve(outDir, filename.replace('.pdf', '-layout.png')), fullPage: true });
    await page.pdf({ path: resolve(outDir, filename), format: 'A4', printBackground: true, preferCSSPageSize: true, displayHeaderFooter: true,
      headerTemplate: '<div style="width:100%;font:8px Arial;color:#667085;padding-left:17mm">23120037 | HW04</div>',
      footerTemplate: '<div style="width:100%;font:8px Arial;color:#667085;text-align:center"><span class="pageNumber"></span> / <span class="totalPages"></span></div>',
      margin: { top: '22mm', right: '17mm', bottom: '22mm', left: '17mm' }
    });
    await page.close();
  }
} finally { await browser.close(); }
await mkdir(resolve('reports'), { recursive: true });
await copyFile(resolve(outDir, 'Main_Report.pdf'), resolve('reports/Main_Report.pdf'));
await copyFile(resolve(outDir, 'AI_Audit.pdf'), resolve('docs/AI_Audit.pdf'));
await copyFile(resolve(outDir, 'AI_Critique.pdf'), resolve('docs/AI_Critique.pdf'));
console.log(`Rendered ${jobs.length} PDFs in ${outDir}`);
