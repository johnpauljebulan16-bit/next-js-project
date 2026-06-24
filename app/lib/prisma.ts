import { PrismaClient } from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

let prisma: PrismaClient | undefined;

function createPrismaClient() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    console.warn("DATABASE_URL is not set. Prisma will use an in-memory stub for development.");

    const inMemoryPosts: Array<{ id: string; title: string; content: string | null; published: boolean }> = [];

    return {
      post: {
        findMany: async ({ where }: { where?: { published?: boolean } } = {}) => {
          if (!where || typeof where.published === "undefined") {
            return inMemoryPosts as never;
          }
          return inMemoryPosts.filter((post) => post.published === where.published) as never;
        },
        create: async ({ data }: { data: any }) => {
          const newPost = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            title: data.title,
            content: data.content ?? null,
            published: data.published ?? false,
          };
          inMemoryPosts.push(newPost);
          return newPost as never;
        },
        update: async ({ where, data }: { where: any; data: any }) => {
          const index = inMemoryPosts.findIndex((post) => post.id === where.id);
          if (index === -1) {
            throw new Error("Post not found");
          }
          inMemoryPosts[index] = {
            ...inMemoryPosts[index],
            ...data,
          };
          return inMemoryPosts[index] as never;
        },
        delete: async ({ where }: { where: any }) => {
          const index = inMemoryPosts.findIndex((post) => post.id === where.id);
          if (index === -1) {
            throw new Error("Post not found");
          }
          const deleted = inMemoryPosts.splice(index, 1)[0];
          return deleted as never;
        },
      },
    } as unknown as PrismaClient;
  }

  return new PrismaClient({ adapter: new PrismaMariaDb(databaseUrl) });
}

declare global {
  // eslint-disable-next-line no-var
  var prismaGlobal: PrismaClient | undefined;
}

export function getPrismaClient() {
  if (prisma) return prisma;

  prisma = globalThis.prismaGlobal ?? createPrismaClient();

  if (process.env.NODE_ENV !== "production") {
    globalThis.prismaGlobal = prisma;
  }

  return prisma;
}
 