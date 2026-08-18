import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  icon: LucideIcon;
  iconClassName?: string;
  /** true = ícone ao lado do valor (página Categorias); false = ícone acima (Dashboard) */
  inline?: boolean;
}

export function StatCard({ label, value, icon: Icon, iconClassName, inline = false }: StatCardProps) {
  if (inline) {
    return (
      <Card className="flex items-center gap-4 px-6 py-6">
        <Icon className={cn("size-6 shrink-0", iconClassName ?? "text-gray-700")} />
        <div className="min-w-0">
          <p className="truncate text-2xl font-bold text-gray-800">{value}</p>
          <p className="text-xs font-medium tracking-wide text-gray-500 uppercase">
            {label}
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="flex flex-col gap-3 px-6 py-6">
      <div className="flex items-center gap-2">
        <Icon className={cn("size-5", iconClassName ?? "text-gray-700")} />
        <p className="text-xs font-medium tracking-wide text-gray-500 uppercase">
          {label}
        </p>
      </div>
      <p className="text-3xl font-bold text-gray-800">{value}</p>
    </Card>
  );
}
