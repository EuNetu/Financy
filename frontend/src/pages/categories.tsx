import { useMemo, useState } from "react";
import { toast } from "sonner";
import { useMutation, useQuery } from "@apollo/client/react";
import {
  ArrowUpDown,
  LoaderCircle,
  Plus,
  SquarePen,
  Tag as TagIcon,
  Trash,
} from "lucide-react";
import { CATEGORIES, type CategoriesData } from "@/graphql/queries";
import {
  DELETE_CATEGORY,
  type DeleteCategoryData,
  type DeleteCategoryVariables,
} from "@/graphql/mutations";
import type { Category } from "@/graphql/types";
import { getCategoryIcon, CATEGORY_COLOR_CLASSES } from "@/lib/category-meta";
import { cn, getErrorMessage } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tag } from "@/components/ui/tag";
import { IconButton } from "@/components/ui/icon-button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageTitle } from "@/components/domain/page-title";
import { StatCard } from "@/components/domain/stat-card";
import { CategoryIcon } from "@/components/domain/category-icon";
import { CategoryFormDialog } from "@/components/domain/category-form-dialog";
import { ConfirmDialog } from "@/components/domain/confirm-dialog";

type DialogState =
  | { kind: "closed" }
  | { kind: "create" }
  | { kind: "edit"; category: Category }
  | { kind: "delete"; category: Category };

export function CategoriesPage() {
  const [dialog, setDialog] = useState<DialogState>({ kind: "closed" });

  const { data, loading } = useQuery<CategoriesData>(CATEGORIES, {
    fetchPolicy: "cache-and-network",
  });

  const [deleteCategory, { loading: deleting }] = useMutation<
    DeleteCategoryData,
    DeleteCategoryVariables
  >(DELETE_CATEGORY, {
    refetchQueries: "active",
    onCompleted: () => {
      toast.success("Categoria excluída com sucesso!");
      setDialog({ kind: "closed" });
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const categories = data?.categories;

  const stats = useMemo(() => {
    if (!categories || categories.length === 0) {
      return { totalTransactions: 0, mostUsed: null as Category | null };
    }
    const totalTransactions = categories.reduce(
      (sum, category) => sum + category.transactionCount,
      0
    );
    const mostUsed = categories.reduce((best, category) =>
      category.transactionCount > best.transactionCount ? category : best
    );
    return { totalTransactions, mostUsed: mostUsed.transactionCount > 0 ? mostUsed : null };
  }, [categories]);

  if (loading && !categories) {
    return (
      <div className="flex justify-center py-24">
        <LoaderCircle className="size-8 animate-spin text-brand-base" />
      </div>
    );
  }

  const MostUsedIcon = stats.mostUsed ? getCategoryIcon(stats.mostUsed.icon) : TagIcon;

  return (
    <div className="flex flex-col gap-6">
      <PageTitle
        title="Categorias"
        subtitle="Organize suas transações por categorias"
        action={
          <Button size="sm" onClick={() => setDialog({ kind: "create" })}>
            <Plus />
            Nova categoria
          </Button>
        }
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          inline
          label="Total de categorias"
          value={String(categories?.length ?? 0)}
          icon={TagIcon}
          iconClassName="text-gray-700"
        />
        <StatCard
          inline
          label="Total de transações"
          value={String(stats.totalTransactions)}
          icon={ArrowUpDown}
          iconClassName="text-accent-purple-base"
        />
        <StatCard
          inline
          label="Categoria mais utilizada"
          value={stats.mostUsed?.title ?? "—"}
          icon={MostUsedIcon}
          iconClassName={
            stats.mostUsed
              ? CATEGORY_COLOR_CLASSES[stats.mostUsed.color].iconText
              : "text-gray-700"
          }
        />
      </div>

      {!categories || categories.length === 0 ? (
        <Card>
          <EmptyState
            icon={TagIcon}
            title="Nenhuma categoria cadastrada"
            description="Crie a sua primeira categoria para organizar suas transações."
            action={
              <Button size="sm" onClick={() => setDialog({ kind: "create" })}>
                <Plus />
                Nova categoria
              </Button>
            }
          />
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Card key={category.id} className="flex flex-col p-5">
              <div className="flex items-start justify-between">
                <CategoryIcon icon={category.icon} color={category.color} />
                <div className="flex gap-2">
                  <IconButton
                    icon={Trash}
                    variant="destructive-outline"
                    aria-label={`Excluir ${category.title}`}
                    onClick={() => setDialog({ kind: "delete", category })}
                  />
                  <IconButton
                    icon={SquarePen}
                    aria-label={`Editar ${category.title}`}
                    onClick={() => setDialog({ kind: "edit", category })}
                  />
                </div>
              </div>
              <h3 className="mt-4 font-semibold text-gray-800">{category.title}</h3>
              <p className={cn("mt-1 text-sm text-gray-500", !category.description && "italic")}>
                {category.description ?? "Sem descrição"}
              </p>
              <div className="mt-auto flex items-center justify-between pt-5">
                <Tag color={category.color}>{category.title}</Tag>
                <span className="text-sm text-gray-500">
                  {category.transactionCount}{" "}
                  {category.transactionCount === 1 ? "item" : "itens"}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {(dialog.kind === "create" || dialog.kind === "edit") && (
        <CategoryFormDialog
          key={dialog.kind === "edit" ? dialog.category.id : "new"}
          open
          onOpenChange={(open) => {
            if (!open) setDialog({ kind: "closed" });
          }}
          category={dialog.kind === "edit" ? dialog.category : undefined}
        />
      )}

      <ConfirmDialog
        open={dialog.kind === "delete"}
        onOpenChange={(open) => {
          if (!open) setDialog({ kind: "closed" });
        }}
        title="Excluir categoria"
        description={
          dialog.kind === "delete"
            ? `Tem certeza que deseja excluir "${dialog.category.title}"? As transações desta categoria também serão excluídas. Essa ação não pode ser desfeita.`
            : ""
        }
        loading={deleting}
        onConfirm={() => {
          if (dialog.kind === "delete") {
            void deleteCategory({ variables: { id: dialog.category.id } });
          }
        }}
      />
    </div>
  );
}
