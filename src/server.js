import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import {
  ListToolsRequestSchema,
  CallToolRequestSchema,
  ListResourcesRequestSchema,
  ReadResourceRequestSchema,
} from '../node_modules/@modelcontextprotocol/sdk/dist/esm/types.js';
import {
  listBooks,
  findBook,
  searchBooks,
  DEFAULT_BOOKS_DIR,
} from './catalog.js';

const server = new Server(
  {
    name: 'mcp-ebook-catalog-server',
    version: '1.0.0',
  },
  {
    capabilities: {
      tools: {},
      resources: {},
    },
  },
);

server.setRequestHandler(ListToolsRequestSchema, async () => ({
  tools: [
    {
      name: 'list_books',
      description: 'List every ebook in the local catalog with title, author, format, and notes.',
      inputSchema: {
        type: 'object',
        properties: {},
        additionalProperties: false,
      },
    },
    {
      name: 'get_book',
      description: 'Get the full details of one ebook by its exact title.',
      inputSchema: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Exact title of the book' },
        },
        required: ['title'],
        additionalProperties: false,
      },
    },
    {
      name: 'search_books',
      description: 'Search ebooks by title, author, format, or notes.',
      inputSchema: {
        type: 'object',
        properties: {
          query: { type: 'string', description: 'Words to match against title, author, format, or notes' },
        },
        required: ['query'],
        additionalProperties: false,
      },
    },
  ],
}));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  if (name === 'list_books') {
    const books = listBooks(DEFAULT_BOOKS_DIR);
    return {
      content: [{ type: 'text', text: JSON.stringify(books, null, 2) }],
    };
  }

  if (name === 'get_book') {
    const book = findBook(args.title, DEFAULT_BOOKS_DIR);
    if (!book) {
      return {
        content: [{ type: 'text', text: `No book found with title "${args.title}".` }],
        isError: true,
      };
    }
    return {
      content: [{ type: 'text', text: JSON.stringify(book, null, 2) }],
    };
  }

  if (name === 'search_books') {
    const books = searchBooks(args.query, DEFAULT_BOOKS_DIR);
    return {
      content: [{ type: 'text', text: JSON.stringify(books, null, 2) }],
    };
  }

  throw new Error(`Unknown tool: ${name}`);
});

server.setRequestHandler(ListResourcesRequestSchema, async () => ({
  resources: [
    {
      uri: 'ebook://catalog',
      name: 'Ebook catalog',
      description: 'The full local ebook catalog: title, author, format, and notes for every book.',
      mimeType: 'application/json',
    },
  ],
}));

server.setRequestHandler(ReadResourceRequestSchema, async (request) => {
  const { uri } = request.params;
  if (uri !== 'ebook://catalog') {
    throw new Error(`Unknown resource: ${uri}`);
  }
  const books = listBooks(DEFAULT_BOOKS_DIR);
  return {
    contents: [
      {
        uri,
        mimeType: 'application/json',
        text: JSON.stringify(books, null, 2),
      },
    ],
  };
});

const transport = new StdioServerTransport();
await server.connect(transport);
