const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const decimalFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** 123456 -> "R$ 1.234,56" */
export function formatCents(cents: number): string {
  return currencyFormatter.format(cents / 100);
}

/** 123456 -> "1.234,56" (sem o símbolo R$) */
export function formatCentsPlain(cents: number): string {
  return decimalFormatter.format(cents / 100);
}

/** 123456, EXPENSE -> "- R$ 1.234,56" */
export function formatSignedCents(cents: number, type: "INCOME" | "EXPENSE"): string {
  const sign = type === "EXPENSE" ? "- " : "+ ";
  return sign + formatCents(Math.abs(cents));
}

/**
 * "2026-08-18T15:00:00.000Z" -> "18/08/26".
 * Nunca usa new Date(iso) para não sofrer com fuso (UTC-3).
 */
export function formatDate(iso: string): string {
  const [year, month, day] = iso.slice(0, 10).split("-");
  return `${day}/${month}/${year.slice(2)}`;
}

/** "2026-08-18T15:00:00.000Z" -> "2026-08-18" (valor de <input type="date">) */
export function isoToDateInput(iso: string): string {
  return iso.slice(0, 10);
}

/** "2026-08-18" (input date) -> ISO ancorado ao meio-dia local (evita voltar um dia no fuso) */
export function dateInputToISO(value: string): string {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12).toISOString();
}

/** Últimos 12 meses para o filtro de período: [{ label: "Agosto / 2026", month: 8, year: 2026 }] */
export function lastTwelveMonths(): { label: string; month: number; year: number }[] {
  const formatter = new Intl.DateTimeFormat("pt-BR", { month: "long" });
  const now = new Date();
  return Array.from({ length: 12 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - index, 1);
    const monthName = formatter.format(date);
    return {
      label: `${monthName.charAt(0).toUpperCase()}${monthName.slice(1)} / ${date.getFullYear()}`,
      month: date.getMonth() + 1,
      year: date.getFullYear(),
    };
  });
}
