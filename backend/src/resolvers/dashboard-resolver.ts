import { Authorized, Ctx, Query, Resolver } from "type-graphql";
import type { Context } from "../context";
import { requireUserId } from "../context";
import { Transaction } from "../models/transaction";
import { CategorySummary, DashboardPayload } from "../models/payloads";
import { TransactionType } from "../models/enums";

@Resolver()
export class DashboardResolver {
  @Authorized()
  @Query(() => DashboardPayload)
  async dashboard(@Ctx() ctx: Context): Promise<DashboardPayload> {
    const userId = requireUserId(ctx);

    const now = new Date();
    // Limites em UTC: consistentes com o filtro de período das transações
    const monthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const nextMonthStart = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1));

    const [allTimeByType, monthByType, recentTransactions, categories, countByCategory, sumByCategory] =
      await Promise.all([
        ctx.prisma.transaction.groupBy({
          by: ["type"],
          where: { userId },
          _sum: { amountInCents: true },
        }),
        ctx.prisma.transaction.groupBy({
          by: ["type"],
          where: { userId, date: { gte: monthStart, lt: nextMonthStart } },
          _sum: { amountInCents: true },
        }),
        ctx.prisma.transaction.findMany({
          where: { userId },
          orderBy: [{ date: "desc" }, { createdAt: "desc" }],
          take: 5,
          include: { category: true },
        }),
        ctx.prisma.category.findMany({ where: { userId } }),
        ctx.prisma.transaction.groupBy({
          by: ["categoryId"],
          where: { userId },
          _count: { _all: true },
        }),
        ctx.prisma.transaction.groupBy({
          by: ["categoryId"],
          where: { userId },
          _sum: { amountInCents: true },
        }),
      ]);

    const sumOfType = (
      groups: { type: string; _sum: { amountInCents: number | null } }[],
      type: TransactionType
    ): number =>
      groups.find((group) => group.type === type)?._sum.amountInCents ?? 0;

    const allTimeIncome = sumOfType(allTimeByType, TransactionType.INCOME);
    const allTimeExpense = sumOfType(allTimeByType, TransactionType.EXPENSE);
    const monthIncomeInCents = sumOfType(monthByType, TransactionType.INCOME);
    const monthExpenseInCents = sumOfType(monthByType, TransactionType.EXPENSE);

    const countMap = new Map(
      countByCategory.map((group) => [group.categoryId, group._count._all])
    );
    const sumMap = new Map(
      sumByCategory.map((group) => [group.categoryId, group._sum.amountInCents ?? 0])
    );

    const categorySummaries: CategorySummary[] = categories
      .map((category) => ({
        categoryId: category.id,
        title: category.title,
        icon: category.icon,
        color: category.color as CategorySummary["color"],
        transactionCount: countMap.get(category.id) ?? 0,
        totalInCents: sumMap.get(category.id) ?? 0,
      }))
      .sort((a, b) => b.transactionCount - a.transactionCount);

    return {
      balanceInCents: allTimeIncome - allTimeExpense,
      monthIncomeInCents,
      monthExpenseInCents,
      recentTransactions: recentTransactions as unknown as Transaction[],
      categorySummaries,
    };
  }
}
