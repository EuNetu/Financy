import { useId, type ReactNode, type SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Label } from "./label";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helper?: string;
  error?: string;
  placeholder?: string;
  children: ReactNode;
  containerClassName?: string;
}

export function Select({
  label,
  helper,
  error,
  placeholder,
  children,
  containerClassName,
  className,
  id,
  value,
  defaultValue,
  ...props
}: SelectProps) {
  const autoId = useId();
  const selectId = id ?? autoId;
  const isEmpty = (value ?? defaultValue ?? "") === "";

  return (
    <div className={cn("flex flex-col gap-1.5", containerClassName)}>
      {label && (
        <Label htmlFor={selectId} className={cn(error && "text-danger")}>
          {label}
        </Label>
      )}
      <div className="relative">
        <select
          id={selectId}
          value={value}
          defaultValue={defaultValue}
          className={cn(
            "h-12 w-full cursor-pointer appearance-none rounded-lg border border-gray-200 bg-white px-3 pr-10 text-base text-gray-800 focus:border-brand-base focus:ring-2 focus:ring-brand-base/30 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-100",
            isEmpty && "text-gray-400",
            error && "border-danger focus:border-danger focus:ring-danger/30",
            className
          )}
          {...props}
        >
          {placeholder !== undefined && (
            <option value="" disabled hidden>
              {placeholder}
            </option>
          )}
          {children}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-gray-400" />
      </div>
      {error ? (
        <p className="text-xs text-danger">{error}</p>
      ) : helper ? (
        <p className="text-xs text-gray-500">{helper}</p>
      ) : null}
    </div>
  );
}
