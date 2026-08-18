import { GraphQLError } from "graphql";

export function unauthenticated(): GraphQLError {
  return new GraphQLError("Você precisa estar autenticado.", {
    extensions: { code: "UNAUTHENTICATED" },
  });
}

export function notFound(entity: string): GraphQLError {
  return new GraphQLError(`${entity} não encontrada.`, {
    extensions: { code: "NOT_FOUND" },
  });
}

export function badRequest(message: string): GraphQLError {
  return new GraphQLError(message, {
    extensions: { code: "BAD_USER_INPUT" },
  });
}
