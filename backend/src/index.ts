import "reflect-metadata";
import "dotenv/config";
import cors from "cors";
import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { buildSchema } from "type-graphql";
import { authChecker } from "./auth-checker";
import { createContext, type Context } from "./context";
import { resolvers } from "./resolvers";

async function bootstrap(): Promise<void> {
  const schema = await buildSchema({
    resolvers,
    authChecker,
    validate: false,
  });

  const server = new ApolloServer<Context>({
    schema,
    formatError(formattedError) {
      // Não vaza detalhes internos (Prisma, stack traces) para o cliente
      if (formattedError.extensions?.code === "INTERNAL_SERVER_ERROR") {
        return {
          message: "Erro interno do servidor.",
          extensions: { code: "INTERNAL_SERVER_ERROR" },
        };
      }
      return formattedError;
    },
  });
  await server.start();

  const app = express();

  app.use(
    "/graphql",
    cors(),
    express.json(),
    expressMiddleware(server, { context: createContext })
  );

  const port = Number(process.env.PORT ?? 4000);
  app.listen(port, () => {
    console.log(`🚀 Financy API rodando em http://localhost:${port}/graphql`);
  });
}

bootstrap().catch((error) => {
  console.error("Falha ao iniciar o servidor:", error);
  process.exit(1);
});
