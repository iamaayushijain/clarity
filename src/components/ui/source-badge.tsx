import { cn } from "@/lib/utils";
import { BookOpen, FileText, GraduationCap, Newspaper } from "lucide-react";

type SourceType = "journal" | "book" | "news" | "academic";

interface SourceBadgeProps {
  type: SourceType;
  name: string;
  className?: string;
}

const typeConfig = {
  journal: {
    icon: FileText,
    bgClass: "bg-primary/10",
    textClass: "text-primary",
  },
  book: {
    icon: BookOpen,
    bgClass: "bg-secondary",
    textClass: "text-secondary-foreground",
  },
  news: {
    icon: Newspaper,
    bgClass: "bg-accent",
    textClass: "text-accent-foreground",
  },
  academic: {
    icon: GraduationCap,
    bgClass: "bg-primary/10",
    textClass: "text-primary",
  },
};

export function SourceBadge({ type, name, className }: SourceBadgeProps) {
  const config = typeConfig[type];
  const Icon = config.icon;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium",
        config.bgClass,
        config.textClass,
        className
      )}
    >
      <Icon className="h-3 w-3" />
      {name}
    </span>
  );
}
