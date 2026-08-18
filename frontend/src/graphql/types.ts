import type { CategoryColor } from "@/lib/category-meta";

export type TransactionType = "INCOME" | "EXPENSE";

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Category {
  id: string;
  title: string;
  description: string | null;
  icon: string;
  color: CategoryColor;
  transactionCount: number;
}

export interface Transaction {
  id: string;
  description: string;
  date: string;
  amountInCents: number;
  type: TransactionType;
  category: Pick<Category, "id" | "title" | "icon" | "color">;
}

export interface CategorySummary {
  categoryId: string;
  title: string;
  icon: string;
  color: CategoryColor;
  transactionCount: number;
  totalInCents: number;
}
