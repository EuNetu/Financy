import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useMutation } from "@apollo/client/react";
import {
  CREATE_CATEGORY,
  UPDATE_CATEGORY,
  type CreateCategoryData,
  type CreateCategoryVariables,
  type UpdateCategoryData,
  type UpdateCategoryVariables,
} from "@/graphql/mutations";
import type { Category } from "@/graphql/types";
import { CATEGORY_COLORS, CATEGORY_ICONS } from "@/lib/category-meta";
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
import { Label } from "@/components/ui/label";
import { IconPicker } from "./icon-picker";
import { ColorPicker } from "./color-picker";

const categorySchema = z.object({
  title: z.string().trim().min(1, "Informe o título."),
  description: z.string(),
  icon: z.string().min(1, "Selecione um ícone."),
  color: z.enum(CATEGORY_COLORS),
});

type CategoryFormValues = z.infer<typeof categorySchema>;

interface CategoryFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Presente = modo edição */
  category?: Category;
}

export function CategoryFormDialog({
  open,
  onOpenChange,
  category,
}: CategoryFormDialogProps) {
  const isEditing = category !== undefined;

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: isEditing
      ? {
          title: category.title,
          description: category.description ?? "",
          icon: category.icon,
          color: category.color,
        }
      : {
          title: "",
          description: "",
          icon: CATEGORY_ICONS[0],
          color: "GREEN",
        },
  });

  const [createCategory, { loading: creating }] = useMutation<
    CreateCategoryData,
    CreateCategoryVariables
  >(CREATE_CATEGORY, {
    refetchQueries: "active",
    onCompleted: () => {
      toast.success("Categoria criada com sucesso!");
      onOpenChange(false);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const [updateCategory, { loading: updating }] = useMutation<
    UpdateCategoryData,
    UpdateCategoryVariables
  >(UPDATE_CATEGORY, {
    refetchQueries: "active",
    onCompleted: () => {
      toast.success("Categoria atualizada com sucesso!");
      onOpenChange(false);
    },
    onError: (error) => toast.error(getErrorMessage(error)),
  });

  const loading = creating || updating;

  function onSubmit(values: CategoryFormValues) {
    const input = {
      title: values.title,
      description: values.description.trim() === "" ? null : values.description.trim(),
      icon: values.icon,
      color: values.color,
    };
    if (isEditing) {
      void updateCategory({ variables: { id: category.id, input } });
    } else {
      void createCategory({ variables: { input } });
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditing ? "Editar categoria" : "Nova categoria"}</DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Atualize as informações da categoria"
              : "Organize suas transações com categorias"}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
          <Input
            label="Título"
            placeholder="Ex. Alimentação"
            error={errors.title?.message}
            {...register("title")}
          />

          <Input
            label="Descrição"
            placeholder="Descrição da categoria"
            helper="Opcional"
            error={errors.description?.message}
            {...register("description")}
          />

          <div className="flex flex-col gap-1.5">
            <Label className={cn(errors.icon && "text-danger")}>Ícone</Label>
            <Controller
              control={control}
              name="icon"
              render={({ field }) => (
                <IconPicker value={field.value} onChange={field.onChange} />
              )}
            />
            {errors.icon && <p className="text-xs text-danger">{errors.icon.message}</p>}
          </div>

          <div className="flex flex-col gap-1.5">
            <Label className={cn(errors.color && "text-danger")}>Cor</Label>
            <Controller
              control={control}
              name="color"
              render={({ field }) => (
                <ColorPicker value={field.value} onChange={field.onChange} />
              )}
            />
            {errors.color && <p className="text-xs text-danger">{errors.color.message}</p>}
          </div>

          <Button type="submit" disabled={loading} className="mt-1 w-full">
            {loading ? "Salvando..." : "Salvar"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
