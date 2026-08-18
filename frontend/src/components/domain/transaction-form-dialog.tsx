import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useMutation, useQuery } from "@apollo/client/react";
import { CircleArrowDown, CircleArrowUp } from "lucide-react";
import { CATEGORIES, type CategoriesData } from "@/graphql/queries";
import {
  CREATE_TRANSACTION,
  UPDATE_TRANSACTION,
  type CreateTransactionData,
  type CreateTransactionVariables,
  type UpdateTransactionData,
  type UpdateTransactionVariables,
} from "@/graphql/mutations";
import type { Transaction } from "@/graphql/types";
import { dateInputToISO, isoToDateInput } from "@/lib/format";
import { cn, getErrorMessage } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { MoneyInput } from "./money-input";

const transactionSchema = z.object({
  type: z.enum(["INCOME", "EXPENSE"]),
  description: z.string().trim().min(1, "Informe a descrição."),
  date: z.string().min(1, "Selecione a data."),
  amountInCents: z
    .number()
    .nullable()
    .refine((value) => value !== null && value > 0, "Informe um valor maior que zero."),
  categoryId: z.string().min(1, "Selecione a categoria."),
});

type TransactionFormValues = z.infer<typeof transactionSchema>;

interface TransactionFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Presente = modo edição */
  transaction?: Transaction;
}

export function TransactionFormDialog({
  open,
  onOpenChange,
  transaction,
}: TransactionFormDialogProps) {
  const isEditing = transaction !== undefined;

  const { data: categoriesData } = useQuery<CategoriesData>(CATEGORIES);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionSchema),
    defaultValues: isEditing
      ? {
          type: transaction.type,
          description: transaction.description,
          date: isoToDateInput(transaction.date),
          amountInCents: transaction.amountInCents,
          categoryId: transaction.category.id,
        }
      : {
          type: "EXPENSE",
          description: "",
          date: "",
          amountInCents: null,
          categoryId: "",
        },
  });

  const [createTransaction, { loading: creating }] = useMutation<
    CreateTransactionData,
    CreateTransactionVariables
  >(CREATE_TRANSACTION, {
    refetchQueries: "active",
    onCompleted: () => {
      toast.success("Transação criada com sucesso!");
      onOpenChange(false);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const [updateTransaction, { loading: updating }] = useMutation<
    UpdateTransactionData,
    UpdateTransactionVariables
  >(UPDATE_TRANSACTION, {
    refetchQueries: "active",
    onCompleted: () => {
      toast.success("Transação atualizada com sucesso!");
      onOpenChange(false);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const loading = creating || updating;

  function onSubmit(values: TransactionFormValues) {
    const input = {
      description: values.description,
      date: dateInputToISO(values.date),
      amountInCents: values.amountInCents as number,
      type: values.type,
      categoryId: values.categoryId,
    };
    if (isEditing) {
      void updateTransaction({ variables: { id: transaction.id, input } });
    } else {
      void createTransaction({ variables: { input } });
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Editar transação" : "Nova transação"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Atualize as informações da transação"
              : "Registre sua despesa ou receita"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Controller
            control={control}
            name="type"
            render={({ field }) => (
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => field.onChange("EXPENSE")}
                  aria-pressed={field.value === "EXPENSE"}
                  className={cn(
                    "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border font-medium transition-colors",
                    field.value === "EXPENSE"
                      ? "border-danger text-gray-800"
                      : "border-gray-200 text-gray-500 hover:bg-gray-100"
                  )}
                >
                  <CircleArrowDown
                    className={cn(
                      "size-5",
                      field.value === "EXPENSE" ? "text-danger" : "text-gray-400"
                    )}
                  />
                  Despesa
                </button>
                <button
                  type="button"
                  onClick={() => field.onChange("INCOME")}
                  aria-pressed={field.value === "INCOME"}
                  className={cn(
                    "flex h-12 cursor-pointer items-center justify-center gap-2 rounded-lg border font-medium transition-colors",
                    field.value === "INCOME"
                      ? "border-success text-gray-800"
                      : "border-gray-200 text-gray-500 hover:bg-gray-100"
                  )}
                >
                  <CircleArrowUp
                    className={cn(
                      "size-5",
                      field.value === "INCOME" ? "text-success" : "text-gray-400"
                    )}
                  />
                  Receita
                </button>
              </div>
            )}
          />

          <Input
            label="Descrição"
            placeholder="Ex. Almoço no restaurante"
            error={errors.description?.message}
            {...register("description")}
          />

          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5">
              <Label className={cn(errors.date && "text-danger")}>Data</Label>
              <input
                type="date"
                {...register("date")}
                className={cn(
                  "h-12 w-full rounded-lg border border-gray-200 bg-white px-3 text-base text-gray-800 focus:border-brand-base focus:ring-2 focus:ring-brand-base/30 focus:outline-none",
                  errors.date && "border-danger focus:border-danger focus:ring-danger/30"
                )}
              />
              {errors.date && <p className="text-xs text-danger">{errors.date.message}</p>}
            </div>
            <Controller
              control={control}
              name="amountInCents"
              render={({ field }) => (
                <MoneyInput
                  label="Valor"
                  value={field.value}
                  onChange={field.onChange}
                  error={errors.amountInCents?.message}
                />
              )}
            />
          </div>

          <Controller
            control={control}
            name="categoryId"
            render={({ field }) => (
              <Select
                label="Categoria"
                placeholder="Selecione"
                error={errors.categoryId?.message}
                value={field.value}
                onChange={field.onChange}
              >
                {categoriesData?.categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.title}
                  </option>
                ))}
              </Select>
            )}
          />

          <Button type="submit" disabled={loading} className="mt-1 w-full">
            {loading ? "Salvando..." : "Salvar"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
