import { motion } from "framer-motion";
import { AlertTriangle, Calendar, GraduationCap, Quote, Scale } from "lucide-react";
import { cn } from "@/lib/utils";

interface CredibilityCardProps {
  source: {
    journalName: string;
    publicationDate: string;
    citationCount: number;
    authorBackground: string;
    politicalLeaning?: string;
    economicContext?: string;
    potentialBias: "low" | "medium" | "high";
    biasExplanation: string;
  };
  delay?: number;
}

const biasConfig = {
  low: {
    label: "Low Bias Risk",
    color: "text-confidence-high",
    bgColor: "bg-confidence-high/10",
  },
  medium: {
    label: "Moderate Bias Risk",
    color: "text-confidence-medium",
    bgColor: "bg-confidence-medium/10",
  },
  high: {
    label: "High Bias Risk",
    color: "text-confidence-low",
    bgColor: "bg-confidence-low/10",
  },
};

export function CredibilityCard({ source, delay = 0 }: CredibilityCardProps) {
  const biasInfo = biasConfig[source.potentialBias];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-xl border border-border bg-card p-5 card-hover space-y-4"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-serif text-lg font-semibold text-foreground">
          {source.journalName}
        </h3>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
            biasInfo.bgColor,
            biasInfo.color
          )}
        >
          <AlertTriangle className="h-3 w-3" />
          {biasInfo.label}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            Published
          </div>
          <p className="text-sm font-medium text-foreground">{source.publicationDate}</p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Quote className="h-3.5 w-3.5" />
            Citations
          </div>
          <p className="text-sm font-medium text-foreground">
            {source.citationCount.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <GraduationCap className="h-3.5 w-3.5" />
          Author Background
        </div>
        <p className="text-sm text-foreground leading-relaxed">{source.authorBackground}</p>
      </div>

      {(source.politicalLeaning || source.economicContext) && (
        <div className="grid grid-cols-2 gap-4 pt-3 border-t border-border">
          {source.politicalLeaning && (
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-muted-foreground">Political Leaning</span>
              <p className="text-sm font-medium text-foreground">{source.politicalLeaning}</p>
            </div>
          )}
          {source.economicContext && (
            <div className="space-y-1.5">
              <span className="text-xs font-medium text-muted-foreground">Economic Context</span>
              <p className="text-sm font-medium text-foreground">{source.economicContext}</p>
            </div>
          )}
        </div>
      )}

      <div className="flex items-start gap-2 p-3 rounded-lg bg-muted">
        <Scale className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="text-xs font-semibold text-muted-foreground">Bias Assessment</span>
          <p className="text-sm text-foreground leading-relaxed">{source.biasExplanation}</p>
        </div>
      </div>
    </motion.div>
  );
}
