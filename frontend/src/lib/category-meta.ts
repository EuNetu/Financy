import {
  BaggageClaim,
  BookOpen,
  BriefcaseBusiness,
  CarFront,
  Dumbbell,
  Gift,
  HeartPulse,
  House,
  Mailbox,
  PawPrint,
  PiggyBank,
  ReceiptText,
  ShoppingCart,
  Tag,
  Ticket,
  ToolCase,
  Utensils,
  type LucideIcon,
} from "lucide-react";

export const CATEGORY_COLORS = [
  "GREEN",
  "BLUE",
  "PURPLE",
  "PINK",
  "RED",
  "ORANGE",
  "YELLOW",
] as const;

export type CategoryColor = (typeof CATEGORY_COLORS)[number];

/** Os 16 ícones do seletor, na ordem exata do Figma. */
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

export type CategoryIconName = (typeof CATEGORY_ICONS)[number];

const ICON_COMPONENTS: Record<CategoryIconName, LucideIcon> = {
  "briefcase-business": BriefcaseBusiness,
  "car-front": CarFront,
  "heart-pulse": HeartPulse,
  "piggy-bank": PiggyBank,
  "shopping-cart": ShoppingCart,
  ticket: Ticket,
  "tool-case": ToolCase,
  utensils: Utensils,
  "paw-print": PawPrint,
  house: House,
  gift: Gift,
  dumbbell: Dumbbell,
  "book-open": BookOpen,
  "baggage-claim": BaggageClaim,
  mailbox: Mailbox,
  "receipt-text": ReceiptText,
};

export function getCategoryIcon(name: string): LucideIcon {
  return ICON_COMPONENTS[name as CategoryIconName] ?? Tag;
}

/** Classes literais por cor — Tailwind v4 só enxerga classes escritas por extenso. */
export const CATEGORY_COLOR_CLASSES: Record<
  CategoryColor,
  { iconBg: string; iconText: string; tagBg: string; tagText: string; swatch: string; ring: string }
> = {
  GREEN: {
    iconBg: "bg-accent-green-light",
    iconText: "text-accent-green-dark",
    tagBg: "bg-accent-green-light",
    tagText: "text-accent-green-dark",
    swatch: "bg-accent-green-base",
    ring: "ring-accent-green-base",
  },
  BLUE: {
    iconBg: "bg-accent-blue-light",
    iconText: "text-accent-blue-dark",
    tagBg: "bg-accent-blue-light",
    tagText: "text-accent-blue-dark",
    swatch: "bg-accent-blue-base",
    ring: "ring-accent-blue-base",
  },
  PURPLE: {
    iconBg: "bg-accent-purple-light",
    iconText: "text-accent-purple-dark",
    tagBg: "bg-accent-purple-light",
    tagText: "text-accent-purple-dark",
    swatch: "bg-accent-purple-base",
    ring: "ring-accent-purple-base",
  },
  PINK: {
    iconBg: "bg-accent-pink-light",
    iconText: "text-accent-pink-dark",
    tagBg: "bg-accent-pink-light",
    tagText: "text-accent-pink-dark",
    swatch: "bg-accent-pink-base",
    ring: "ring-accent-pink-base",
  },
  RED: {
    iconBg: "bg-accent-red-light",
    iconText: "text-accent-red-dark",
    tagBg: "bg-accent-red-light",
    tagText: "text-accent-red-dark",
    swatch: "bg-accent-red-base",
    ring: "ring-accent-red-base",
  },
  ORANGE: {
    iconBg: "bg-accent-orange-light",
    iconText: "text-accent-orange-dark",
    tagBg: "bg-accent-orange-light",
    tagText: "text-accent-orange-dark",
    swatch: "bg-accent-orange-base",
    ring: "ring-accent-orange-base",
  },
  YELLOW: {
    iconBg: "bg-accent-yellow-light",
    iconText: "text-accent-yellow-dark",
    tagBg: "bg-accent-yellow-light",
    tagText: "text-accent-yellow-dark",
    swatch: "bg-accent-yellow-base",
    ring: "ring-accent-yellow-base",
  },
};
