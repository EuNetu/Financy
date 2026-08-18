import type { AuthChecker } from "type-graphql";
import type { Context } from "./context";
import { unauthenticated } from "./errors";

export const authChecker: AuthChecker<Context> = async ({ context }) => {
  if (!context.userId) {
    throw unauthenticated();
  }

  // Um token válido de um usuário já removido não deve autenticar
  const user = await context.prisma.user.findUnique({
    where: { id: context.userId },
    select: { id: true },
  });
  if (!user) {
    throw unauthenticated();
  }

  return true;
};
