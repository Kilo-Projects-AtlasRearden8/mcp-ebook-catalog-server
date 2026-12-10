# mcp-ebook-catalog-server

A small, local-first Model Context Protocol (MCP) server that puts your personal ebook library — KDP titles and books you already own — at an AI assistant's fingertips. Each book's title, author, format, and notes are read from local files on your computer. Nothing is uploaded, and no API key or account is needed.

Built and maintained by Asdale Dynamics, LLC.

## The problem it solves

If your ebooks live as files in folders, finding details means hunting: open File Explorer, click through directories, open a file, read the metadata by hand. And you can't easily hand that information to an AI assistant so it can answer questions like "Do I own this in EPUB or PDF?" or "What did I note about that title?"

This server reads your ebook files and exposes them to an AI assistant through MCP, so the assistant can list, search, and look up your books for you.

## What it does

Once connected to an MCP host (such as an AI assistant or MCP Inspector), the server offers:

- `list_books` — every ebook in your catalog, with title, author, format, and notes
- `get_book` — full details for one book, looked up by its exact title
- `search_books` — search across title, author, format, and notes
- `ebook://catalog` — the complete catalog as a single JSON resource

## Book file format

Each book is a markdown file with a small YAML frontmatter block at the top. Store these files in the `books/` folder (or point `EBOOK_CATALOG_DIR` at another folder).

```
---
title: Getting Started with Local AI
author: Example Author
format: EPUB
notes: Sample KDP title. Written in plain, friendly English.
---
```

Only `.md` files that include all four fields — title, author, format, and notes — are added to the catalog.

## Usage

### 1. Install

From this folder:

```bash
npm install
```

### 2. Run the tests

```bash
npm test
```

All tests run offline. You should see something like:

```text
# tests 7
# pass 7
# fail 0
```

### 3. Run the MCP server

```bash
node src/server.js
```

The server speaks MCP over standard input/output and is meant to be launched by an MCP host.

### 4. Connect an MCP client

Add this to your MCP client's server configuration, replacing the path with the absolute path to this project on your machine:

```json
{
  "mcpServers": {
    "ebook-catalog": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-ebook-catalog-server/src/server.js"]
    }
  }
}
```

To point the server at a different books folder, add the `EBOOK_CATALOG_DIR` environment variable:

```json
{
  "mcpServers": {
    "ebook-catalog": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-ebook-catalog-server/src/server.js"],
      "env": {
        "EBOOK_CATALOG_DIR": "/absolute/path/to/your/ebooks"
      }
    }
  }
}
```

Without `EBOOK_CATALOG_DIR`, the server reads from the `books/` folder next to the project.

## Tools and resources

| Tool | What it does |
|------|--------------|
| `list_books` | List every ebook with title, author, format, and notes |
| `get_book` | Look up one book by its exact title (case-insensitive) |
| `search_books` | Search title, author, format, or notes for matching words |

| Resource | What it provides |
|----------|------------------|
| `ebook://catalog` | The full catalog as JSON |

## Principles

- **Local-first.** Your books stay on your computer. Nothing is uploaded or sent anywhere.
- **No keys.** No API keys, accounts, or network access required.
- **Tested.** `npm test` runs the catalog-parsing tests offline.
- **Plain English.** Written to be approachable and step-by-step, never condescending.

## Credit

Built and maintained by Asdale Dynamics, LLC.

## License

MIT. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).
