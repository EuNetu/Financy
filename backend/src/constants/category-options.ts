export const CATEGORY_ICONS = [
  "briefcase-business",
  "car-front",
  "heart-pulse",
  "piggy-bank",
  "shopping-cart",
  "ticket",
  "tool-case",
  "utensils",
  "paw-print",
  "house",
  "gift",
  "dumbbell",
  "book-open",
  "baggage-claim",
  "mailbox",
  "receipt-text",
] as const;

export type CategoryIcon = (typeof CATEGORY_ICONS)[number];

export function isValidCategoryIcon(icon: string): boolean {
  return (CATEGORY_ICONS as readonly string[]).includes(icon);
}
