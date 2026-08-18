import {
  Arg,
  Args,
  Authorized,
  Ctx,
  ID,
  Mutation,
  Query,
  Resolver,
} from "type-graphql";
import type { Prisma } from "@prisma/client";
import type { Context } from "../context";
import { requireUserId } from "../context";
import { badRequest, notFound } from "../errors";
import { Transaction } from "../models/transaction";
import { TransactionsPayload } from "../models/payloads";
import {
  CreateTransactionInput,
  TransactionsArgs,
  UpdateTransactionInput,
} from "../inputs/transaction-inputs";

async function assertCategoryOwnership(
  ctx: Context,
  categoryId: string,
  userId: string
): Promise<void> {
  const category = await ctx.prisma.category.findFirst({
    where: { id: categoryId, userId },
  });
  if (!category) {
    throw notFound("Categoria");
  }
}

@Resolver(() => Transaction)
export class TransactionResolver {
  @Authorized()
  @Query(() => TransactionsPayload)
  async transactions(
    @Args(() => TransactionsArgs) args: TransactionsArgs,
    @Ctx() ctx: Context
  ): Promise<TransactionsPayload> {
    const userId = requireUserId(ctx);
    const { page, perPage, search, type, categoryId, month, year } = args;

    if (page < 1) {
      throw badRequest("A página deve ser maior ou igual a 1.");
    }
    if (perPage < 1 || perPage > 50) {
      throw badRequest("O tamanho da página deve estar entre 1 e 50.");
    }
    if ((month != null) !== (year != null)) {
      throw badRequest("Informe mês e ano juntos para filtrar por período.");
    }
    if (month != null && (month < 1 || month > 12)) {
      throw badRequest("O mês deve estar entre 1 e 12.");
    }
    if (year != null && (year < 1970 || year > 2100)) {
      throw badRequest("O ano informado é inválido.");
    }

    const where: Prisma.TransactionWhereInput = { userId };
    if (search && search.trim().length > 0) {
      where.description = { contains: search.trim() };
    }
    if (type) {
      where.type = type;
    }
    if (categoryId) {
      where.categoryId = categoryId;
    }
    if (month != null && year != null) {
      // Limites em UTC: os meses não mudam conforme o fuso do servidor
      where.date = {
        gte: new Date(Date.UTC(year, month - 1, 1)),
        lt: new Date(Date.UTC(year, month, 1)),
      };
    }

    const [items, totalCount] = await Promise.all([
      ctx.prisma.transaction.findMany({
        where,
        skip: (page - 1) * perPage,
        take: perPage,
        orderBy: [{ date: "desc" }, { createdAt: "desc" }],
        include: { category: true },
      }),
      ctx.prisma.transaction.count({ where }),
    ]);

    return {
      items: items as unknown as Transaction[],
      totalCount,
      page,
      perPage,
      totalPages: Math.max(1, Math.ceil(totalCount / perPage)),
    };
  }

  @Authorized()
  @Query(() => Transaction)
  async transaction(
    @Arg("id", () => ID) id: string,
    @Ctx() ctx: Context
  ): Promise<Transaction> {
    const userId = requireUserId(ctx);
    const transaction = await ctx.prisma.transaction.findFirst({
      where: { id, userId },
      include: { category: true },
    });
    if (!transaction) {
      throw notFound("Transação");
    }
    return transaction as unknown as Transaction;
  }

  @Authorized()
  @Mutation(() => Transaction)
  async createTransaction(
    @Arg("input", () => CreateTransactionInput) input: CreateTransactionInput,
    @Ctx() ctx: Context
  ): Promise<Transaction> {
    const userId = requireUserId(ctx);
    const description = input.description.trim();

    if (description.length === 0) {
      throw badRequest("Informe a descrição da transação.");
    }
    if (!Number.isInteger(input.amountInCents) || input.amountInCents <= 0) {
      throw badRequest("O valor deve ser maior que zero.");
    }
    await assertCategoryOwnership(ctx, input.categoryId, userId);

    const transaction = await ctx.prisma.transaction.create({
      data: {
        description,
        date: input.date,
        amountInCents: input.amountInCents,
        type: input.type,
        categoryId: input.categoryId,
        userId,
      },
      include: { category: true },
    });
    return transaction as unknown as Transaction;
  }

  @Authorized()
  @Mutation(() => Transaction)
  async updateTransaction(
    @Arg("id", () => ID) id: string,
    @Arg("input", () => UpdateTransactionInput) input: UpdateTransactionInput,
    @Ctx() ctx: Context
  ): Promise<Transaction> {
    const userId = requireUserId(ctx);

    const existing = await ctx.prisma.transaction.findFirst({
      where: { id, userId },
    });
    if (!existing) {
      throw notFound("Transação");
    }

    // Nenhuma coluna de transação é anulável: null explícito é tratado como "não alterar"
    if (input.description != null && input.description.trim().length === 0) {
      throw badRequest("Informe a descrição da transação.");
    }
    if (
      input.amountInCents != null &&
      (!Number.isInteger(input.amountInCents) || input.amountInCents <= 0)
    ) {
      throw badRequest("O valor deve ser maior que zero.");
    }
    if (input.categoryId != null) {
      await assertCategoryOwnership(ctx, input.categoryId, userId);
    }

    const transaction = await ctx.prisma.transaction.update({
      where: { id },
      data: {
        ...(input.description != null && {
          description: input.description.trim(),
        }),
        ...(input.date != null && { date: input.date }),
        ...(input.amountInCents != null && {
          amountInCents: input.amountInCents,
        }),
        ...(input.type != null && { type: input.type }),
        ...(input.categoryId != null && { categoryId: input.categoryId }),
      },
      include: { category: true },
    });
    return transaction as unknown as Transaction;
  }

  @Authorized()
  @Mutation(() => Transaction)
  async deleteTransaction(
    @Arg("id", () => ID) id: string,
    @Ctx() ctx: Context
  ): Promise<Transaction> {
    const userId = requireUserId(ctx);

    const existing = await ctx.prisma.transaction.findFirst({
      where: { id, userId },
    });
    if (!existing) {
      throw notFound("Transação");
    }

    const transaction = await ctx.prisma.transaction.delete({
      where: { id },
      include: { category: true },
    });
    return transaction as unknown as Transaction;
  }
}
