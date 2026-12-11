import { cn } from "@/lib/utils";

export default function LoadingSpinner({ className }) {
  return (
    <div className={cn("flex items-center justify-center py-20", className)}>
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-4 border-blush-100" />
        <div className="absolute inset-0 rounded-full border-4 border-blush-400 border-t-transparent animate-spin" />
      </div>
    </div>
  );
}
