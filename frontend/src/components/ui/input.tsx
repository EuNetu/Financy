import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
  icon?: LucideIcon;
  rightSlot?: ReactNode;
  containerClassName?: string;
}

export function Input({
  label,
  helper,
  error,
  icon: Icon,
  rightSlot,
  containerClassName,
  className,
  id,
  ...props
}: InputProps) {
  const autoId = useId();
  const inputId = id ?? autoId;

  return (
    <div className={cn("flex flex-col gap-1.5", containerClassName)}>
      {label && (
        <Label htmlFor={inputId} className={cn(error && "text-danger")}>
          {label}
        </Label>
      )}
      <div className="relative">
        {Icon && (
          <Icon
            className={cn(
              "pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-gray-400",
              error && "text-danger"
            )}
          />
        )}
        <input
          id={inputId}
          className={cn(
            "h-12 w-full rounded-lg border border-gray-200 bg-white px-3 text-base text-gray-800 placeholder:text-gray-400 focus:border-brand-base focus:ring-2 focus:ring-brand-base/30 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500",
            Icon && "pl-10",
            rightSlot != null && "pr-11",
            error && "border-danger focus:border-danger focus:ring-danger/30",
            className
          )}
          {...props}
        />
        {rightSlot != null && (
          <div className="absolute top-1/2 right-3 -translate-y-1/2">{rightSlot}</div>
        )}
      </div>
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : helper ? (
        <p className="text-xs text-gray-500">{helper}</p>
      ) : null}
    </div>
  );
}
