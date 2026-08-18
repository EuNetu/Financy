import { CATEGORY_COLOR_CLASSES, type CategoryColor } from "@/lib/category-meta";
import { cn } from "@/lib/utils";

interface TagProps {
  color: CategoryColor | "GRAY";
  children: React.ReactNode;
  className?: string;
}

export function Tag({ color, children, className }: TagProps) {
  const colorClasses =
    color === "GRAY"
      ? "bg-gray-200 text-gray-600"
      : cn(CATEGORY_COLOR_CLASSES[color].tagBg, CATEGORY_COLOR_CLASSES[color].tagText);

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium whitespace-nowrap",
        colorClasses,
        className
      )}
    >
      {children}
    </span>
  );
}
