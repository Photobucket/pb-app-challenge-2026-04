import { GraphQLScalarType } from 'graphql';
import { mockPhotos } from './mockData';

// DateTime scalar: passes through ISO strings in both directions.
const DateTime = new GraphQLScalarType({
  name: 'DateTime',
  description: 'ISO-8601 date-time string',
  serialize: (value) => {
    if (value instanceof Date) return value.toISOString();
    return String(value);
  },
  parseValue: (value) => String(value),
  parseLiteral: (ast) => ('value' in ast ? String(ast.value) : null),
});

function decodeCursor(cursor: string): number {
  const n = parseInt(cursor, 10);
  return Number.isFinite(n) ? n : 0;
}

function encodeCursor(index: number): string {
  return String(index);
}

// Simulate a small amount of network latency so loading states are visible.
const LATENCY_MS = 350;
const delay = () => new Promise((r) => setTimeout(r, LATENCY_MS));

export const resolvers = {
  DateTime,
  Query: {
    photos: async (
      _: unknown,
      args: { first?: number; after?: string; since?: string }
    ) => {
      await delay();
      const first = args.first ?? 50;
      const startIndex = args.after ? decodeCursor(args.after) + 1 : 0;

      let pool = mockPhotos;
      if (args.since) {
        pool = pool.filter((p) => p.capturedAt >= args.since!);
      }

      const page = pool.slice(startIndex, startIndex + first);
      const endIndex = startIndex + page.length - 1;
      const hasNextPage = endIndex < pool.length - 1;

      return {
        edges: page.map((node, i) => ({
          node,
          cursor: encodeCursor(startIndex + i),
        })),
        pageInfo: {
          hasNextPage,
          endCursor: page.length > 0 ? encodeCursor(endIndex) : null,
        },
        totalCount: pool.length,
      };
    },
    photo: async (_: unknown, args: { id: string }) => {
      await delay();
      return mockPhotos.find((p) => p.id === args.id) ?? null;
    },
  },
};
