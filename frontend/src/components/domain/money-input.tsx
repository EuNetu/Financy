import { useId } from "react";
import { formatCentsPlain } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/label";

interface MoneyInputProps {
  label?: string;
  error?: string;
  value: number | null;
  onChange: (cents: number | null) => void;
}

export function MoneyInput({ label, error, value, onChange }: MoneyInputProps) {
  const inputId = useId();

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <Label htmlFor={inputId} className={cn(error && "text-danger")}>
          {label}
        </Label>
      )}
      <div className="relative">
        <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-gray-500">
          R$
        </span>
        <input
          id={inputId}
          inputMode="numeric"
          autoComplete="off"
          placeholder="0,00"
          value={value == null ? "" : formatCentsPlain(value)}
          onChange={(event) => {
            const digits = event.target.value.replace(/\D/g, "").slice(0, 13);
            onChange(digits ? Number(digits) : null);
          }}
          className={cn(
            "h-12 w-full rounded-lg border border-gray-200 bg-white pr-3 pl-10 text-base text-gray-800 placeholder:text-gray-400 focus:border-brand-base focus:ring-2 focus:ring-brand-base/30 focus:outline-none",
            error && "border-danger focus:border-danger focus:ring-danger/30"
          )}
        />
      </div>
      {error && <p className="text-xs text-danger">{error}</p>}
    </div>
  );
}
