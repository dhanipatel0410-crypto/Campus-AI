import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import type { DocumentPage, LoadedDocument } from '../types';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

interface PdfTextItemLike {
  str?: string;
  transform?: number[];
  hasEOL?: boolean;
}

/**
 * Parses a user-uploaded PDF completely client-side in the browser.
 * Preserves exact 1-based page numbers and reconstructs readable paragraphs.
 * Zero bytes leave the user's device.
 */
export async function parsePdfFile(
  file: File,
  onProgress?: (currentPage: number, totalPages: number) => void,
): Promise<LoadedDocument> {
  const buffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(buffer) });
  const pdf = await loadingTask.promise;
  const totalPages = pdf.numPages;

  const pages: DocumentPage[] = [];

  for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();

    const lines: string[] = [];
    let currentLine = '';
    let lastY: number | null = null;

    for (const rawItem of content.items) {
      const item = rawItem as PdfTextItemLike;
      if (typeof item.str !== 'string') continue;
      const y = Array.isArray(item.transform) ? Math.round(item.transform[5]) : null;

      if (lastY !== null && y !== null && Math.abs(y - lastY) > 5) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = item.str;
      } else {
        currentLine += (currentLine && item.str && !currentLine.endsWith(' ') && !item.str.startsWith(' ') ? ' ' : '') + item.str;
      }

      if (item.hasEOL) {
        if (currentLine.trim()) lines.push(currentLine.trim());
        currentLine = '';
      }

      if (y !== null) lastY = y;
    }

    if (currentLine.trim()) lines.push(currentLine.trim());

    const text = lines.join('\n').trim() || '(No extractable text found on this page — it may contain scanned images.)';
    const firstMeaningfulLine =
      lines.find((line) => line.length >= 6 && line.length <= 92) || `Page ${pageNum}`;

    pages.push({
      pageNumber: pageNum,
      section: pageNum <= 3 ? 'Front Matter' : `Pages ${Math.floor((pageNum - 1) / 10) * 10 + 1}–${Math.min(totalPages, Math.floor((pageNum - 1) / 10) * 10 + 10)}`,
      title: firstMeaningfulLine,
      text,
    });

    onProgress?.(pageNum, totalPages);
  }

  const cleanTitle = file.name.replace(/\.pdf$/i, '').replace(/[_-]+/g, ' ').trim() || 'Uploaded PDF Document';

  return {
    id: `custom-${Date.now()}`,
    title: cleanTitle,
    subtitle: `Uploaded locally · ${totalPages} page${totalPages === 1 ? '' : 's'} · Processed in-browser with PDF.js`,
    sourceLabel: `Local PDF · ${totalPages} pages`,
    totalPages,
    pages,
    isCustomUpload: true,
    fileSizeBytes: file.size,
  };
}
