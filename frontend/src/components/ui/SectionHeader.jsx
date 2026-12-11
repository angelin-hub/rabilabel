import { cn } from "@/lib/utils";

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  centered = true,
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 mb-10",
        centered && "items-center text-center",
        className
      )}
    >
      {eyebrow && (
        <span className="section-subheading tracking-widest text-blush-400 text-xs font-semibold uppercase">
          {eyebrow}
        </span>
      )}
      <h2 className="section-heading font-display">{title}</h2>
      {subtitle && (
        <p className="text-gray-500 text-sm md:text-base max-w-lg mt-1">
          {subtitle}
        </p>
      )}
    </div>
  );
}
