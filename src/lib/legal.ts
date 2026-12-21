import { readFileSync } from 'node:fs';
import path from 'node:path';

// Legal texts are written in parallel chats into content/legal/ (CLAUDE.md, "Texts
// written in parallel chats"). This reads them at build time and turns the small
// Markdown subset they use into blocks. No Markdown dependency needed.

export const LEGAL_DOCS = ['privacy', 'terms', 'accessibility'] as const;
export type LegalDoc = (typeof LEGAL_DOCS)[number];

export type Block =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; text: string }
  | { type: 'p'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; start: number; items: string[] }
  | { type: 'table'; head: string[]; rows: string[][] };

export type LegalText = {
  status: string;
  title: string;
  updated: string | null;
  blocks: Block[];
  placeholders: number;
};

const NOT_PAGE_TEXT = /^##\s+(שאלות פתוחות|open questions)/i;
// No \b here: in JavaScript \b does not see Hebrew letters as word characters.
const UPDATED = /^(עודכ\S* לאחרונה|עדכון אחרון|last updated)(?=[:\s])/i;
const DRAFT_LINE = /^\*\*(טיוטה|draft)(?!\p{L}).*\*\*$/iu;

export function isLegalDoc(s: string): s is LegalDoc {
  return (LEGAL_DOCS as readonly string[]).includes(s);
}

export function loadLegal(doc: LegalDoc, locale: 'he' | 'en'): LegalText {
  const raw = readFileSync(path.join(process.cwd(), 'content', 'legal', `${doc}.${locale}.md`), 'utf8');
  return parseLegal(raw);
}

export function parseLegal(raw: string): LegalText {
  const lines = raw.replace(/\r\n/g, '\n').split('\n');
  const status = (lines.find((l) => /^status:/i.test(l)) ?? 'status: draft').split(':')[1].trim();

  // Page text starts at the first "# " heading; everything above is notes for the builder.
  const start = lines.findIndex((l) => /^#\s/.test(l));
  const title = lines[start].replace(/^#\s+/, '').trim();
  const body: string[] = [];
  for (const l of lines.slice(start + 1)) {
    if (NOT_PAGE_TEXT.test(l)) break;
    body.push(l);
  }

  const blocks: Block[] = [];
  let updated: string | null = null;
  let h2 = 0;
  let i = 0;
  while (i < body.length) {
    const line = body[i].trim();
    if (!line || /^---+$/.test(line) || line.startsWith('>')) { i++; continue; }
    if (/^##\s/.test(line)) { blocks.push({ type: 'h2', id: `s${++h2}`, text: line.replace(/^##\s+/, '') }); i++; continue; }
    if (/^###\s/.test(line)) { blocks.push({ type: 'h3', text: line.replace(/^###\s+/, '') }); i++; continue; }
    if (line.startsWith('|')) {
      const rows: string[][] = [];
      while (i < body.length && body[i].trim().startsWith('|')) {
        const cells = body[i].trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        if (!cells.every((c) => /^:?-{3,}:?$/.test(c))) rows.push(cells);
        i++;
      }
      blocks.push({ type: 'table', head: rows[0] ?? [], rows: rows.slice(1) });
      continue;
    }
    if (/^[-*]\s/.test(line)) {
      const items: string[] = [];
      while (i < body.length && /^[-*]\s/.test(body[i].trim())) { items.push(body[i].trim().replace(/^[-*]\s+/, '')); i++; }
      blocks.push({ type: 'ul', items });
      continue;
    }
    if (/^\d+\.\s/.test(line)) {
      const startNum = Number(line.match(/^(\d+)/)![1]);
      const items: string[] = [];
      while (i < body.length && /^\d+\.\s/.test(body[i].trim())) { items.push(body[i].trim().replace(/^\d+\.\s+/, '')); i++; }
      blocks.push({ type: 'ol', start: startNum, items });
      continue;
    }
    // Paragraph: consecutive non-empty lines that start no other block.
    const para: string[] = [];
    while (i < body.length && body[i].trim() && !/^(#{2,3}\s|\||[-*]\s|\d+\.\s|>|---)/.test(body[i].trim())) { para.push(body[i].trim()); i++; }
    const text = para.join(' ');
    if (DRAFT_LINE.test(text)) continue; // the page shows its own draft banner
    if (updated === null && blocks.length === 0 && UPDATED.test(text)) { updated = text; continue; }
    blocks.push({ type: 'p', text });
  }

  const all = [title, updated ?? '', ...blocks.flatMap((b) =>
    b.type === 'ul' || b.type === 'ol' ? b.items : b.type === 'table' ? [...b.head, ...b.rows.flat()] : [b.text])].join('\n');
  const placeholders = (all.match(/\[[^\]]+\](?!\()/g) ?? []).length;
  return { status, title, updated, blocks, placeholders };
}
