import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/utils";

interface AvatarProps {
  name: string;
  size?: "sm" | "lg";
  className?: string;
}

export function Avatar({ name, size = "sm", className }: AvatarProps) {
  return (
    <AvatarPrimitive.Root
      className={cn(
        "flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-gray-300",
        size === "sm" ? "size-9" : "size-16",
        className
      )}
    >
      <AvatarPrimitive.Fallback
        className={cn(
          "font-semibold text-gray-700",
          size === "sm" ? "text-sm" : "text-xl"
        )}
      >
        {getInitials(name)}
      </AvatarPrimitive.Fallback>
    </AvatarPrimitive.Root>
  );
}
