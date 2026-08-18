import {
  CATEGORY_COLOR_CLASSES,
  getCategoryIcon,
  type CategoryColor,
} from "@/lib/category-meta";
import { cn } from "@/lib/utils";

interface CategoryIconProps {
  icon: string;
  color: CategoryColor;
  size?: "sm" | "md";
}

export function CategoryIcon({ icon, color, size = "sm" }: CategoryIconProps) {
  const Icon = getCategoryIcon(icon);
  const classes = CATEGORY_COLOR_CLASSES[color];

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-lg",
        size === "sm" ? "size-10" : "size-10",
        classes.iconBg,
        classes.iconText
      )}
    >
      <Icon className="size-5" />
    </div>
  );
}
