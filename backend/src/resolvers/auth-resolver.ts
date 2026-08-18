import { Arg, Ctx, Mutation, Resolver } from "type-graphql";
import { Prisma } from "@prisma/client";
import type { Context } from "../context";
import { badRequest } from "../errors";
import {
  comparePassword,
  DUMMY_PASSWORD_HASH,
  hashPassword,
  signToken,
} from "../lib/auth";
import { AuthPayload } from "../models/payloads";
import { LoginInput, RegisterInput } from "../inputs/auth-inputs";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

@Resolver()
export class AuthResolver {
  @Mutation(() => AuthPayload)
  async register(
    @Arg("input", () => RegisterInput) input: RegisterInput,
    @Ctx() ctx: Context
  ): Promise<AuthPayload> {
    const name = input.name.trim();
    const email = input.email.trim().toLowerCase();

    if (name.length === 0) {
      throw badRequest("Informe o seu nome completo.");
    }
    if (!EMAIL_REGEX.test(email)) {
      throw badRequest("Informe um e-mail válido.");
    }
    if (input.password.length < 8) {
      throw badRequest("A senha deve ter no mínimo 8 caracteres.");
    }

    try {
      const user = await ctx.prisma.user.create({
        data: {
          name,
          email,
          passwordHash: await hashPassword(input.password),
        },
      });

      return { token: signToken(user.id), user };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        throw badRequest("Este e-mail já está cadastrado.");
      }
      throw error;
    }
  }

  @Mutation(() => AuthPayload)
  async login(
    @Arg("input", () => LoginInput) input: LoginInput,
    @Ctx() ctx: Context
  ): Promise<AuthPayload> {
    const email = input.email.trim().toLowerCase();
    const user = await ctx.prisma.user.findUnique({ where: { email } });

    // Compara sempre contra um hash (mesmo sem usuário) para igualar o tempo de resposta
    const passwordMatches = await comparePassword(
      input.password,
      user?.passwordHash ?? DUMMY_PASSWORD_HASH
    );

    if (!user || !passwordMatches) {
      throw badRequest("E-mail ou senha inválidos.");
    }

    return { token: signToken(user.id), user };
  }
}
