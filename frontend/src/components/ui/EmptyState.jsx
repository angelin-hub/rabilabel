import { cn } from "@/lib/utils";

export default function EmptyState({
  icon = "♡",
  title = "New collections coming soon ♡",
  description = "Check back soon for our latest arrivals!",
  className,
}) {
  return (
    <div className={cn("empty-state", className)}>
      <span className="text-7xl opacity-20 select-none">{icon}</span>
      <div className="flex flex-col gap-2">
        <p className="font-display italic text-xl text-gray-400">{title}</p>
        {description && <p className="text-sm text-gray-300">{description}</p>}
      </div>
    </div>
  );
}
