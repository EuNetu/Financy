import {
  CATEGORY_COLORS,
  CATEGORY_COLOR_CLASSES,
  type CategoryColor,
} from "@/lib/category-meta";
import { cn } from "@/lib/utils";

interface ColorPickerProps {
  value: CategoryColor | null;
  onChange: (color: CategoryColor) => void;
}

export function ColorPicker({ value, onChange }: ColorPickerProps) {
  return (
    <div className="grid grid-cols-7 gap-2">
      {CATEGORY_COLORS.map((color) => {
        const classes = CATEGORY_COLOR_CLASSES[color];
        const selected = value === color;
        return (
          <button
            key={color}
            type="button"
            onClick={() => onChange(color)}
            aria-label={color.toLowerCase()}
            aria-pressed={selected}
            className={cn(
              "h-9 w-full cursor-pointer rounded-lg transition-all",
              classes.swatch,
              selected && cn("ring-2 ring-offset-2", classes.ring)
            )}
          />
        );
      })}
    </div>
  );
}
