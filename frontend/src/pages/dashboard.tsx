import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import {
  ChevronRight,
  CircleArrowDown,
  CircleArrowUp,
  LoaderCircle,
  Plus,
  Wallet,
} from "lucide-react";
import { DASHBOARD, type DashboardData } from "@/graphql/queries";
import { formatCents, formatDate, formatSignedCents } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { EmptyState } from "@/components/ui/empty-state";
import { StatCard } from "@/components/domain/stat-card";
import { CategoryIcon } from "@/components/domain/category-icon";
import { TransactionFormDialog } from "@/components/domain/transaction-form-dialog";

export function DashboardPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { data, loading } = useQuery<DashboardData>(DASHBOARD, {
    fetchPolicy: "cache-and-network",
  });

  if (loading && !data) {
    return (
      <div className="flex justify-center py-24">
        <LoaderCircle className="size-8 animate-spin text-brand-base" />
      </div>
    );
  }

  const dashboard = data?.dashboard;
  if (!dashboard) {
    return null;
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          label="Saldo total"
          value={formatCents(dashboard.balanceInCents)}
          icon={Wallet}
          iconClassName="text-accent-purple-base"
        />
        <StatCard
          label="Receitas do mês"
          value={formatCents(dashboard.monthIncomeInCents)}
          icon={CircleArrowUp}
          iconClassName="text-success"
        />
        <StatCard
          label="Despesas do mês"
          value={formatCents(dashboard.monthExpenseInCents)}
          icon={CircleArrowDown}
          iconClassName="text-danger"
        />
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <h2 className="text-xs font-medium tracking-wide text-gray-500 uppercase">
              Transações recentes
            </h2>
            <Link
              to="/transactions"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-base hover:underline"
            >
              Ver todas
              <ChevronRight className="size-4" />
            </Link>
          </div>

          {dashboard.recentTransactions.length === 0 ? (
            <EmptyState
              title="Nenhuma transação ainda"
              description="Crie a sua primeira transação para começar a acompanhar suas finanças."
            />
          ) : (
            <ul className="divide-y divide-gray-200">
              {dashboard.recentTransactions.map((transaction) => (
                <li
                  key={transaction.id}
                  className="flex items-center justify-between gap-4 px-6 py-4"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <CategoryIcon
                      icon={transaction.category.icon}
                      color={transaction.category.color}
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-gray-800">
                        {transaction.description}
                      </p>
                      <p className="text-sm text-gray-500">
                        {formatDate(transaction.date)}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-4">
                    <Tag color={transaction.category.color}>
                      {transaction.category.title}
                    </Tag>
                    <span className="font-bold text-gray-800">
                      {formatSignedCents(transaction.amountInCents, transaction.type)}
                    </span>
                    {transaction.type === "INCOME" ? (
                      <CircleArrowUp className="size-5 text-success" />
                    ) : (
                      <CircleArrowDown className="size-5 text-danger" />
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="border-t border-gray-200 px-6 py-3">
            <button
              type="button"
              onClick={() => setDialogOpen(true)}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg py-2 font-medium text-brand-base transition-colors hover:bg-gray-100"
            >
              <Plus className="size-5" />
              Nova transação
            </button>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <h2 className="text-xs font-medium tracking-wide text-gray-500 uppercase">
              Categorias
            </h2>
            <Link
              to="/categories"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-base hover:underline"
            >
              Gerenciar
              <ChevronRight className="size-4" />
            </Link>
          </div>

          {dashboard.categorySummaries.length === 0 ? (
            <EmptyState
              title="Nenhuma categoria ainda"
              description="Crie categorias para organizar suas transações."
            />
          ) : (
            <ul className={cn("flex flex-col gap-1 px-6 py-4")}>
              {dashboard.categorySummaries.slice(0, 5).map((summary) => (
                <li
                  key={summary.categoryId}
                  className="flex items-center justify-between gap-3 py-2"
                >
                  <Tag color={summary.color}>{summary.title}</Tag>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-gray-500">
                      {summary.transactionCount}{" "}
                      {summary.transactionCount === 1 ? "item" : "itens"}
                    </span>
                    <span className="font-bold text-gray-800">
                      {formatCents(summary.totalInCents)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </div>

      {dialogOpen && (
        <TransactionFormDialog open={dialogOpen} onOpenChange={setDialogOpen} />
      )}
    </div>
  );
}
