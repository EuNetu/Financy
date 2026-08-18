import { CircleArrowDown, CircleArrowUp } from "lucide-react";
import type { TransactionType } from "@/graphql/types";

export function TypeBadge({ type }: { type: TransactionType }) {
  if (type === "INCOME") {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm text-success">
        <CircleArrowUp className="size-4" />
        Entrada
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-danger">
      <CircleArrowDown className="size-4" />
      Saída
    </span>
  );
}
