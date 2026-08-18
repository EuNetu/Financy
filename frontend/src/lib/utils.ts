import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? (parts[parts.length - 1][0] ?? "") : "";
  return (first + last).toUpperCase();
}

export function getErrorMessage(error: unknown): string {
  if (error && typeof error === "object") {
    const err = error as { errors?: { message?: string }[]; message?: string };
    if (Array.isArray(err.errors) && err.errors[0]?.message) {
      return err.errors[0].message;
    }
    if (typeof err.message === "string" && err.message.length > 0) {
      return err.message;
    }
  }
  return "Ocorreu um erro inesperado. Tente novamente.";
}
