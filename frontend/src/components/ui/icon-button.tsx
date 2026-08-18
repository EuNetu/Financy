import type { ButtonHTMLAttributes } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: LucideIcon;
  variant?: "outline" | "destructive-outline";
  "aria-label": string;
}

export function IconButton({
  icon: Icon,
  variant = "outline",
  className,
  type,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type ?? "button"}
      className={cn(
        "flex size-8 cursor-pointer items-center justify-center rounded-lg border bg-white transition-colors disabled:pointer-events-none disabled:opacity-50",
        variant === "outline" &&
          "border-gray-200 text-gray-500 hover:bg-gray-100 hover:text-gray-700",
        variant === "destructive-outline" &&
          "border-accent-red-light text-danger hover:border-danger hover:bg-accent-red-light/40",
        className
      )}
      {...props}
    >
      <Icon className="size-4" />
    </button>
  );
}
