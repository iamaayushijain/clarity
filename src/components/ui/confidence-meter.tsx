import { cn } from "@/lib/utils";

interface ConfidenceMeterProps {
  level: "high" | "medium" | "low";
  className?: string;
}

const levelConfig = {
  high: {
    label: "High Confidence",
    color: "bg-confidence-high",
    width: "w-full",
  },
  medium: {
    label: "Medium Confidence",
    color: "bg-confidence-medium",
    width: "w-2/3",
  },
  low: {
    label: "Low Confidence",
    color: "bg-confidence-low",
    width: "w-1/3",
  },
};

export function ConfidenceMeter({ level, className }: ConfidenceMeterProps) {
  const config = levelConfig[level];

  return (
    <div className={cn("space-y-1.5", className)}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-muted-foreground">
          Confidence
        </span>
        <span
          className={cn(
            "text-xs font-semibold",
            level === "high" && "text-confidence-high",
            level === "medium" && "text-confidence-medium",
            level === "low" && "text-confidence-low"
          )}
        >
          {config.label}
        </span>
      </div>
      <div className="h-2 w-full rounded-full bg-muted overflow-hidden">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            config.color,
            config.width
          )}
        />
      </div>
    </div>
  );
}
