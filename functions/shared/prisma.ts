import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../../src/generated/prisma/client.js";
import pg from "pg";

// Reuse the client across warm Lambda invocations
let _prisma: PrismaClient | undefined;

export function getPrisma(): PrismaClient {
  if (!_prisma) {
    const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL! });
    const adapter = new PrismaPg(pool);
    _prisma = new PrismaClient({ adapter });
  }
  return _prisma;
}

export const prisma = getPrisma();
