import type { PrismaClient } from "@prisma/client";
import type { Request } from "express";
import { prisma } from "./lib/prisma";
import { verifyToken } from "./lib/auth";
import { unauthenticated } from "./errors";

export interface Context {
  prisma: PrismaClient;
  userId: string | null;
}

export async function createContext({ req }: { req: Request }): Promise<Context> {
  const header = req.headers.authorization ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  const userId = token ? verifyToken(token) : null;

  return { prisma, userId };
}

export function requireUserId(ctx: Context): string {
  if (!ctx.userId) {
    throw unauthenticated();
  }
  return ctx.userId;
}
