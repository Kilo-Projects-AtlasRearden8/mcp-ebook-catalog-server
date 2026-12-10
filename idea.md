Problem: A person with an ebook library of KDP and self-owned titles can't quickly answer basic questions about it — e.g., "Do I own The Massive AI Manual in EPUB, or just PDF?" — because the details (title, author, format, notes) are scattered across local files and folders, and they have to hunt through them manually to find book info.
Who: Dylan Asdale, a registered nurse turned AI author and founder of Asdale Dynamics, LLC, plus anyone maintaining a personal local ebook library.
Today: They open File Explorer, click through folders, open individual files, and read metadata by hand to remember titles, authors, formats, and notes — slow, error-prone, and impossible to feed to an AI assistant as context.
Alternatives: Calibre — full library manager, but heavy, GUI-first, and overkill for read-only context exposure; manual grep/ls scripts — work but aren't AI-assistant-accessible and require writing and maintaining custom code.
Why this wins: A tiny local-first MCP server that reads ebook metadata directly from local files and exposes title, author, format, and notes as context to AI assistants — no account, no API key, no cloud, minimal code, offline, and testable.
VERDICT: BUILD
