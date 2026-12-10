import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, basename } from 'node:path';

const DEFAULT_BOOKS_DIR = join(process.cwd(), 'books');
const REQUIRED_FIELDS = ['title', 'author', 'format', 'notes'];

export function parseFrontmatter(text) {
  const lines = text.split('\n');
  if (lines[0]?.trim() !== '---') {
    return null;
  }
  const end = lines.findIndex((line, index) => index > 0 && line.trim() === '---');
  if (end === -1) {
    return null;
  }
  const data = {};
  for (let i = 1; i < end; i++) {
    const line = lines[i];
    const colon = line.indexOf(':');
    if (colon === -1) {
      continue;
    }
    const key = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim();
    if (key && value !== undefined) {
      data[key] = value;
    }
  }
  return data;
}

function readBook(filePath) {
  const text = readFileSync(filePath, 'utf8');
  const frontmatter = parseFrontmatter(text);
  if (!frontmatter || !frontmatter.title) {
    return null;
  }
  return {
    title: String(frontmatter.title || ''),
    author: String(frontmatter.author || ''),
    format: String(frontmatter.format || ''),
    notes: String(frontmatter.notes || ''),
    path: basename(filePath),
  };
}

function hasRequiredFields(book) {
  return REQUIRED_FIELDS.every((field) => String(book[field] || '').length > 0);
}

export function listBooks(booksDir = DEFAULT_BOOKS_DIR) {
  let files;
  try {
    files = readdirSync(booksDir);
  } catch (error) {
    if (error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
  const books = [];
  for (const file of files) {
    const fullPath = join(booksDir, file);
    if (!file.endsWith('.md') || !statSync(fullPath).isFile()) {
      continue;
    }
    const book = readBook(fullPath);
    if (book && hasRequiredFields(book)) {
      books.push(book);
    }
  }
  books.sort((a, b) => a.title.localeCompare(b.title));
  return books;
}

export function findBook(title, booksDir = DEFAULT_BOOKS_DIR) {
  const books = listBooks(booksDir);
  const normalized = String(title).trim().toLowerCase();
  return books.find((book) => book.title.toLowerCase() === normalized) || null;
}

export function searchBooks(query, booksDir = DEFAULT_BOOKS_DIR) {
  const books = listBooks(booksDir);
  const term = String(query).trim().toLowerCase();
  if (!term) {
    return books;
  }
  return books.filter(
    (book) =>
      book.title.toLowerCase().includes(term) ||
      book.author.toLowerCase().includes(term) ||
      book.format.toLowerCase().includes(term) ||
      book.notes.toLowerCase().includes(term),
  );
}

export { DEFAULT_BOOKS_DIR };
