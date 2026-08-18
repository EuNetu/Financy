import {
  Arg,
  Authorized,
  Ctx,
  FieldResolver,
  ID,
  Int,
  Mutation,
  Query,
  Resolver,
  Root,
} from "type-graphql";
import type { Context } from "../context";
import { requireUserId } from "../context";
import { badRequest, notFound } from "../errors";
import { Category } from "../models/category";
import {
  CreateCategoryInput,
  UpdateCategoryInput,
} from "../inputs/category-inputs";
import { isValidCategoryIcon } from "../constants/category-options";

@Resolver(() => Category)
export class CategoryResolver {
  @Authorized()
  @Query(() => [Category])
  async categories(@Ctx() ctx: Context): Promise<Category[]> {
    const userId = requireUserId(ctx);
    const categories = await ctx.prisma.category.findMany({
      where: { userId },
      orderBy: { title: "asc" },
    });
    return categories as unknown as Category[];
  }

  @Authorized()
  @Query(() => Category)
  async category(
    @Arg("id", () => ID) id: string,
    @Ctx() ctx: Context
  ): Promise<Category> {
    const userId = requireUserId(ctx);
    const category = await ctx.prisma.category.findFirst({
      where: { id, userId },
    });
    if (!category) {
      throw notFound("Categoria");
    }
    return category as unknown as Category;
  }

  @Authorized()
  @Mutation(() => Category)
  async createCategory(
    @Arg("input", () => CreateCategoryInput) input: CreateCategoryInput,
    @Ctx() ctx: Context
  ): Promise<Category> {
    const userId = requireUserId(ctx);
    const title = input.title.trim();

    if (title.length === 0) {
      throw badRequest("Informe o título da categoria.");
    }
    if (!isValidCategoryIcon(input.icon)) {
      throw badRequest("Ícone inválido.");
    }

    const category = await ctx.prisma.category.create({
      data: {
        title,
        description: input.description?.trim() || null,
        icon: input.icon,
        color: input.color,
        userId,
      },
    });
    return category as unknown as Category;
  }

  @Authorized()
  @Mutation(() => Category)
  async updateCategory(
    @Arg("id", () => ID) id: string,
    @Arg("input", () => UpdateCategoryInput) input: UpdateCategoryInput,
    @Ctx() ctx: Context
  ): Promise<Category> {
    const userId = requireUserId(ctx);

    const existing = await ctx.prisma.category.findFirst({
      where: { id, userId },
    });
    if (!existing) {
      throw notFound("Categoria");
    }

    // Campos anuláveis no GraphQL podem chegar como null explícito:
    // null em campo obrigatório é tratado como "não alterar";
    // null em description limpa o valor.
    if (input.title != null && input.title.trim().length === 0) {
      throw badRequest("Informe o título da categoria.");
    }
    if (input.icon != null && !isValidCategoryIcon(input.icon)) {
      throw badRequest("Ícone inválido.");
    }

    const category = await ctx.prisma.category.update({
      where: { id },
      data: {
        ...(input.title != null && { title: input.title.trim() }),
        ...(input.description !== undefined && {
          description: input.description?.trim() || null,
        }),
        ...(input.icon != null && { icon: input.icon }),
        ...(input.color != null && { color: input.color }),
      },
    });
    return category as unknown as Category;
  }

  @Authorized()
  @Mutation(() => Category)
  async deleteCategory(
    @Arg("id", () => ID) id: string,
    @Ctx() ctx: Context
  ): Promise<Category> {
    const userId = requireUserId(ctx);

    const existing = await ctx.prisma.category.findFirst({
      where: { id, userId },
    });
    if (!existing) {
      throw notFound("Categoria");
    }

    // onDelete: Cascade remove também as transações da categoria
    const category = await ctx.prisma.category.delete({ where: { id } });
    return category as unknown as Category;
  }

  @Authorized()
  @FieldResolver(() => Int)
  async transactionCount(
    @Root() category: Category,
    @Ctx() ctx: Context
  ): Promise<number> {
    const userId = requireUserId(ctx);
    return ctx.prisma.transaction.count({
      where: { categoryId: category.id, userId },
    });
  }
}
