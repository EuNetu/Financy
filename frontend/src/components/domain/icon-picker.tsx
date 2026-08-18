import { CATEGORY_ICONS, getCategoryIcon } from "@/lib/category-meta";
import { cn } from "@/lib/utils";

interface IconPickerProps {
  value: string;
  onChange: (icon: string) => void;
}

export function IconPicker({ value, onChange }: IconPickerProps) {
  return (
    <div className="grid grid-cols-8 gap-2">
      {CATEGORY_ICONS.map((name) => {
        const Icon = getCategoryIcon(name);
        const selected = value === name;
        return (
          <button
            key={name}
            type="button"
            onClick={() => onChange(name)}
            aria-label={name}
            aria-pressed={selected}
            className={cn(
              "flex aspect-square cursor-pointer items-center justify-center rounded-lg border transition-colors",
              selected
                ? "border-brand-base bg-accent-green-light/60 text-brand-base"
                : "border-gray-200 bg-white text-gray-600 hover:bg-gray-100"
            )}
          >
            <Icon className="size-4" />
          </button>
        );
      })}
    </div>
  );
}
