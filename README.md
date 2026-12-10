# mcp-ebook-catalog-server

A local-first Model Context Protocol (MCP) server that exposes a personal ebook library (KDP and owned titles) as context for AI assistants. Each book's title, author, format, and notes are read from local markdown files — no account, no API key, no cloud. Built and published by Asdale Dynamics, LLC.

## What it does

AI assistants hunting through folders for book details can instead ask the MCP server:

- `list_books` — every ebook in the local catalog with title, author, format, and notes
- `get_book` — full details for one book by its exact title
- `search_books` — search across title, author, format, and notes
- `ebook://catalog` resource — the full catalog as JSON

Designed for Dylan Asdale's personal library and anyone else keeping ebooks as local files. Plain English, step-by-step friendly, tested, local-first.

## Book file format

Each book is a markdown file with YAML frontmatter, stored in the `books/` directory (or a directory set with `EBOOK_CATALOG_DIR`):

```
---
title: Getting Started with Local AI
author: Example Author
format: EPUB
notes: Sample KDP title. Beginner-friendly AI guide written plain-English style.
---
```

Only `.md` files with all four fields (title, author, format, notes) are included.

## Usage

### 1. Install

```bash
npm install
```

### 2. Run the tests

```bash
npm test
```

### 3. Run the MCP server

```bash
node src/server.js
```

The server speaks MCP over stdio and expects to be launched by an MCP host (for example an AI assistant or MCP Inspector).

### 4. Example MCP client configuration

Add to your MCP client's servers config:

```json
{
  "mcpServers": {
    "ebook-catalog": {
      "command": "node",
      "args": ["/absolute/path/to/mcp-ebook-catalog-server/src/server.js"],
      "env": {
        "EBOOK_CATALOG_DIR": "/absolute/path/to/your/books"
      }
    }
  }
}
```

Without `EBOOK_CATALOG_DIR`, the server reads from the `books/` folder next to the project.

## Tools

| Tool | Description |
|------|-------------|
| `list_books` | List every ebook in the catalog |
| `get_book` | Get one book by exact title (case-insensitive) |
| `search_books` | Search title, author, format, or notes |

## Resources

| URI | Description |
|-----|-------------|
| `ebook://catalog` | Full catalog JSON: title, author, format, and notes for every book |

## Principles

- Local-first: books stay on your machine; nothing is uploaded
- No keys: no API keys, accounts, or network access required
- Tested: `npm test` runs the catalog parser tests offline
- Credit: built and maintained by Asdale Dynamics, LLC

## License

MIT. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).
