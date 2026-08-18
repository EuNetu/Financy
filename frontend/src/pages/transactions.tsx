import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { useMutation, useQuery } from "@apollo/client/react";
import { LoaderCircle, Plus, Search, SquarePen, Trash } from "lucide-react";
import {
  CATEGORIES,
  TRANSACTIONS,
  type CategoriesData,
  type TransactionsData,
  type TransactionsVariables,
} from "@/graphql/queries";
import {
  DELETE_TRANSACTION,
  type DeleteTransactionData,
  type DeleteTransactionVariables,
} from "@/graphql/mutations";
import type { Transaction, TransactionType } from "@/graphql/types";
import { useDebounce } from "@/hooks/use-debounce";
import { formatDate, formatSignedCents, lastTwelveMonths } from "@/lib/format";
import { getErrorMessage } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Tag } from "@/components/ui/tag";
import { IconButton } from "@/components/ui/icon-button";
import { EmptyState } from "@/components/ui/empty-state";
import { Pagination } from "@/components/ui/pagination";
import { PageTitle } from "@/components/domain/page-title";
import { CategoryIcon } from "@/components/domain/category-icon";
import { TypeBadge } from "@/components/domain/type-badge";
import { TransactionFormDialog } from "@/components/domain/transaction-form-dialog";
import { ConfirmDialog } from "@/components/domain/confirm-dialog";

const PER_PAGE = 10;

type DialogState =
  | { kind: "closed" }
  | { kind: "create" }
  | { kind: "edit"; transaction: Transaction }
  | { kind: "delete"; transaction: Transaction };

export function TransactionsPage() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState<"" | TransactionType>("");
  const [categoryId, setCategoryId] = useState("");
  const [period, setPeriod] = useState("");
  const [page, setPage] = useState(1);
  const [dialog, setDialog] = useState<DialogState>({ kind: "closed" });

  const debouncedSearch = useDebounce(search);
  const months = useMemo(() => lastTwelveMonths(), []);

  // A página só reseta quando o termo debounced muda (não a cada tecla)
  const [prevSearch, setPrevSearch] = useState(debouncedSearch);
  if (prevSearch !== debouncedSearch) {
    setPrevSearch(debouncedSearch);
    setPage(1);
  }

  const [periodMonth, periodYear] = useMemo(() => {
    if (!period) return [null, null];
    const [year, month] = period.split("-").map(Number);
    return [month, year];
  }, [period]);

  const variables: TransactionsVariables = {
    page,
    perPage: PER_PAGE,
    search: debouncedSearch.trim() || null,
    type: type || null,
    categoryId: categoryId || null,
    month: periodMonth,
    year: periodYear,
  };

  const { data, previousData, loading } = useQuery<TransactionsData, TransactionsVariables>(
    TRANSACTIONS,
    { variables, fetchPolicy: "cache-and-network" }
  );

  const { data: categoriesData } = useQuery<CategoriesData>(CATEGORIES);

  const [deleteTransaction, { loading: deleting }] = useMutation<
    DeleteTransactionData,
    DeleteTransactionVariables
  >(DELETE_TRANSACTION, {
    refetchQueries: "active",
    onCompleted: () => {
      toast.success("Transação excluída com sucesso!");
      setDialog({ kind: "closed" });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const result = (data ?? previousData)?.transactions;

  // Ex.: excluir o último item da última página não pode deixar a tabela vazia
  const currentTotalPages = data?.transactions.totalPages;
  useEffect(() => {
    if (currentTotalPages !== undefined && page > currentTotalPages) {
      setPage(currentTotalPages);
    }
  }, [currentTotalPages, page]);
  const hasFilters =
    debouncedSearch.trim() !== "" || type !== "" || categoryId !== "" || period !== "";

  function updateFilter(update: () => void) {
    update();
    setPage(1);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title="Transações"
        subtitle="Gerencie todas as suas transações financeiras"
        action={
          <Button size="sm" onClick={() => setDialog({ kind: "create" })}>
            <Plus />
            Nova transação
          </Button>
        }
      />

      <Card className="grid gap-4 p-6 md:grid-cols-2 lg:grid-cols-[1fr_200px_200px_220px]">
        <Input
          label="Buscar"
          icon={Search}
          placeholder="Buscar por descrição"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <Select
          label="Tipo"
          value={type}
          onChange={(event) =>
            updateFilter(() => setType(event.target.value as "" | TransactionType))
          }
        >
          <option value="">Todos</option>
          <option value="INCOME">Entrada</option>
          <option value="EXPENSE">Saída</option>
        </Select>
        <Select
          label="Categoria"
          value={categoryId}
          onChange={(event) => updateFilter(() => setCategoryId(event.target.value))}
        >
          <option value="">Todas</option>
          {categoriesData?.categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.title}
            </option>
          ))}
        </Select>
        <Select
          label="Período"
          value={period}
          onChange={(event) => updateFilter(() => setPeriod(event.target.value))}
        >
          <option value="">Todos os períodos</option>
          {months.map((item) => (
            <option key={`${item.year}-${item.month}`} value={`${item.year}-${item.month}`}>
              {item.label}
            </option>
          ))}
        </Select>
      </Card>

      <Card className="overflow-hidden">
        {!result && loading ? (
          <div className="flex justify-center py-24">
            <LoaderCircle className="size-8 animate-spin text-brand-base" />
          </div>
        ) : !result || result.totalCount === 0 ? (
          <EmptyState
            title={
              hasFilters
                ? "Nenhuma transação encontrada"
                : "Nenhuma transação cadastrada"
            }
            description={
              hasFilters
                ? "Tente ajustar os filtros para encontrar o que procura."
                : "Crie a sua primeira transação para começar."
            }
            action={
              !hasFilters ? (
                <Button size="sm" onClick={() => setDialog({ kind: "create" })}>
                  <Plus />
                  Nova transação
                </Button>
              ) : undefined
            }
          />
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 text-left text-xs font-medium tracking-wide text-gray-500 uppercase">
                    <th className="px-6 py-4">Descrição</th>
                    <th className="px-6 py-4">Data</th>
                    <th className="px-6 py-4">Categoria</th>
                    <th className="px-6 py-4">Tipo</th>
                    <th className="px-6 py-4 text-right">Valor</th>
                    <th className="px-6 py-4 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {result.items.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <CategoryIcon
                            icon={transaction.category.icon}
                            color={transaction.category.color}
                          />
                          <span className="font-medium text-gray-800">
                            {transaction.description}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-500">
                        {formatDate(transaction.date)}
                      </td>
                      <td className="px-6 py-4">
                        <Tag color={transaction.category.color}>
                          {transaction.category.title}
                        </Tag>
                      </td>
                      <td className="px-6 py-4">
                        <TypeBadge type={transaction.type} />
                      </td>
                      <td className="px-6 py-4 text-right font-bold whitespace-nowrap text-gray-800">
                        {formatSignedCents(transaction.amountInCents, transaction.type)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <IconButton
                            icon={Trash}
                            variant="destructive-outline"
                            aria-label={`Excluir ${transaction.description}`}
                            onClick={() => setDialog({ kind: "delete", transaction })}
                          />
                          <IconButton
                            icon={SquarePen}
                            aria-label={`Editar ${transaction.description}`}
                            onClick={() => setDialog({ kind: "edit", transaction })}
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="border-t border-gray-200">
              <Pagination
                page={result.page}
                perPage={result.perPage}
                totalCount={result.totalCount}
                totalPages={result.totalPages}
                onPageChange={setPage}
              />
            </div>
          </>
        )}
      </Card>

      {(dialog.kind === "create" || dialog.kind === "edit") && (
        <TransactionFormDialog
          key={dialog.kind === "edit" ? dialog.transaction.id : "new"}
          open
          onOpenChange={(open) => {
            if (!open) setDialog({ kind: "closed" });
          }}
          transaction={dialog.kind === "edit" ? dialog.transaction : undefined}
        />
      )}

      <ConfirmDialog
        open={dialog.kind === "delete"}
        onOpenChange={(open) => {
          if (!open) setDialog({ kind: "closed" });
        }}
        title="Excluir transação"
        description={
          dialog.kind === "delete"
            ? `Tem certeza que deseja excluir "${dialog.transaction.description}"? Essa ação não pode ser desfeita.`
            : ""
        }
        loading={deleting}
        onConfirm={() => {
          if (dialog.kind === "delete") {
            void deleteTransaction({ variables: { id: dialog.transaction.id } });
          }
        }}
      />
    </div>
  );
}
