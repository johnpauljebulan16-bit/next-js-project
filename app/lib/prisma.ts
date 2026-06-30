import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

type PostRecord = {
  id: string;
  title: string;
  content: string | null;
  published: boolean;
};

type CommentRecord = {
  id: string;
  content: string | null;
  published: boolean;
  postId: string | null;
};

type PrismaLikeClient = PrismaClient & {
  post: {
    findMany: (args?: { where?: Record<string, unknown>; orderBy?: Record<string, string> }) => Promise<PostRecord[]>;
    create: (args: { data: Omit<PostRecord, "id"> }) => Promise<PostRecord>;
    delete: (args: { where: { id: string } }) => Promise<PostRecord>;
  };
  comment: {
    findMany: (args?: { where?: Record<string, unknown>; orderBy?: Record<string, string> }) => Promise<CommentRecord[]>;
    create: (args: { data: Omit<CommentRecord, "id"> }) => Promise<CommentRecord>;
  };
};

function createPrismaClient(): PrismaLikeClient {
  const databaseUrl = process.env.DATABASE_URL;
  
  if (!databaseUrl) {
    console.error("DATABASE_URL is not set. Please configure your MySQL connection string in .env");
    throw new Error("DATABASE_URL is not configured");
  }

  try {
    return new PrismaClient({
      adapter: new PrismaMariaDb(databaseUrl),
    }) as PrismaLikeClient;
  } catch (error) {
    console.error("Failed to initialize Prisma client:", error);
    throw error;
  }
}

let prisma: PrismaLikeClient | undefined;

declare global {
  // eslint-disable-next-line no-var
  var prismaGlobal: PrismaLikeClient | undefined;
}

export function getPrismaClient(): PrismaLikeClient {
  if (prisma) return prisma;

  prisma = globalThis.prismaGlobal ?? createPrismaClient();

  if (process.env.NODE_ENV !== "production") {
    globalThis.prismaGlobal = prisma;
  }

  return prisma;
}
 