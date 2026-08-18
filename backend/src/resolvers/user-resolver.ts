import { Arg, Authorized, Ctx, Mutation, Query, Resolver } from "type-graphql";
import type { Context } from "../context";
import { requireUserId } from "../context";
import { badRequest } from "../errors";
import { User } from "../models/user";
import { UpdateProfileInput } from "../inputs/auth-inputs";

@Resolver()
export class UserResolver {
  @Authorized()
  @Query(() => User)
  async me(@Ctx() ctx: Context): Promise<User> {
    const userId = requireUserId(ctx);
    return ctx.prisma.user.findUniqueOrThrow({ where: { id: userId } });
  }

  @Authorized()
  @Mutation(() => User)
  async updateProfile(
    @Arg("input", () => UpdateProfileInput) input: UpdateProfileInput,
    @Ctx() ctx: Context
  ): Promise<User> {
    const userId = requireUserId(ctx);
    const name = input.name.trim();

    if (name.length === 0) {
      throw badRequest("Informe o seu nome completo.");
    }

    return ctx.prisma.user.update({
      where: { id: userId },
      data: { name },
    });
  }
}
