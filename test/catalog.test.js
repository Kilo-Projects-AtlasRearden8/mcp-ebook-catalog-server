import { test } from 'node:test';
import assert from 'node:assert/strict';
import { join } from 'node:path';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import {
  listBooks,
  findBook,
  searchBooks,
  parseFrontmatter,
} from '../src/catalog.js';

const booksDir = join(process.cwd(), 'books');

test('listBooks returns all books from the local catalog sorted by title', () => {
  const books = listBooks(booksDir);
  assert.strictEqual(books.length, 4);
  assert.deepStrictEqual(
    books.map((book) => book.title),
    [
      'Chess Openings Pocket Guide',
      'Getting Started with Local AI',
      'Running LLMs on Consumer Hardware',
      'Understanding Artificial Intelligence',
    ],
  );
});

test('every book has title, author, format, and notes', () => {
  const books = listBooks(booksDir);
  for (const book of books) {
    assert.ok(book.title);
    assert.ok(book.author);
    assert.ok(book.format);
    assert.ok(book.notes);
  }
});

test('findBook returns the book with an exact title match (case-insensitive)', () => {
  const book = findBook('RUNNING LLMS ON CONSUMER HARDWARE', booksDir);
  assert.ok(book);
  assert.strictEqual(book.title, 'Running LLMs on Consumer Hardware');
  assert.strictEqual(book.author, 'Jane Coder');
  assert.strictEqual(book.format, 'PDF');
});

test('findBook returns null when no book matches', () => {
  assert.strictEqual(findBook('Nonexistent Book', booksDir), null);
});

test('searchBooks matches against title, author, format, and notes', () => {
  const byTitle = searchBooks('Chess', booksDir);
  assert.strictEqual(byTitle.length, 1);
  assert.strictEqual(byTitle[0].title, 'Chess Openings Pocket Guide');

  const byAuthor = searchBooks('jane coder', booksDir);
  assert.strictEqual(byAuthor.length, 1);

  const byFormat = searchBooks('epub', booksDir);
  assert.strictEqual(byFormat.length, 2);

  const byNotes = searchBooks('quantized', booksDir);
  assert.strictEqual(byNotes.length, 1);

  const empty = searchBooks('zzznothing', booksDir);
  assert.deepStrictEqual(empty, []);
});

test('parseFrontmatter returns null when no frontmatter present', () => {
  assert.strictEqual(parseFrontmatter('Just plain text.'), null);
});

test('listBooks skips non-markdown files and broken entries', () => {
  const dir = mkdtempSync(join(tmpdir(), 'ebook-catalog-test-'));
  try {
    writeFileSync(join(dir, 'good.md'), '---\ntitle: Good Book\nauthor: A Writer\nformat: EPUB\nnotes: A note.\n---\n');
    writeFileSync(join(dir, 'bad.md'), '---\ntitle: \n---\n');
    writeFileSync(join(dir, 'not-a-book.txt'), 'hello');
    writeFileSync(join(dir, 'nofm.md'), 'no frontmatter here');

    const books = listBooks(dir);
    assert.deepStrictEqual(books.map((book) => book.title), ['Good Book']);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
