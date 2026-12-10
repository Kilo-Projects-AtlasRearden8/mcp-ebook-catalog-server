# STATUS

## What was built

A local-first Model Context Protocol (MCP) server that exposes a personal ebook library (KDP and owned titles) as context for AI assistants. Each book's title, author, format, and notes are read from local markdown files with YAML frontmatter — no account, no API key, no cloud. Built and maintained by Asdale Dynamics, LLC.

Files:
- `src/catalog.js` — catalog parser: `listBooks`, `findBook`, `searchBooks`, `parseFrontmatter`. Reads `books/` by default, overridable via `EBOOK_CATALOG_DIR`.
- `src/server.js` — MCP stdio server with tools `list_books`, `get_book`, `search_books` and resource `ebook://catalog`.
- `books/` — four fictional sample ebooks (replace with your own library).
- `test/catalog.test.js` — 7 tests for catalog parsing, run with `node --test`.
- `README.md` — usage instructions with copy-paste commands; credits Asdale Dynamics, LLC.
- `LICENSE` — MIT, Copyright (c) 2026 Asdale Dynamics, LLC.
- `.gitignore` — excludes `node_modules/`.
- `idea.md` — STEP 0 idea record with VERDICT: BUILD.

## How to run it

```bash
npm install        # install dependencies (@modelcontextprotocol/sdk)
npm test           # run the offline test suite (7 tests, all pass)
node src/server.js # start the MCP server on stdio
```

Point an MCP host at `node src/server.js` (absolute path). Optional `EBOOK_CATALOG_DIR` env var points at a different books folder.

Example MCP client config:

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

## Verification results

- `npm test` (node --test): 7/7 tests pass, 0 failures.
- Full MCP stdio smoke test: initialize succeeds; `tools/list` returns `list_books`, `get_book`, `search_books`; `get_book` returns correct title/author/format/notes (case-insensitive title match); `search_books` filters by title/author/format/notes; `ebook://catalog` resource returns all 4 books; unknown title returns `isError: true`; `list_books` returns 4 books.
- `node --check src/server.js` and dynamic `import()` both succeed.
- LICENSE copyright line is exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- README credits Asdale Dynamics, LLC and has a Usage section with copy-paste commands.
- No secrets, API keys, or personal data in files (sample books use fictional names).

## Known gaps

- `@modelcontextprotocol/sdk@1.32.2` does not expose a clean `types` subpath (`@modelcontextprotocol/sdk/types` fails to resolve), so `src/server.js` imports schemas from `@modelcontextprotocol/sdk/types.js`. This works with the committed `package-lock.json`.
- `books/` contains fictional sample data; replace it with your own ebook files.
- stdio transport only; no HTTP/SSE mode.
