import { motion } from "framer-motion";
import { BarChart3, Database, FileSearch, Lightbulb } from "lucide-react";

interface MethodologyCardProps {
  methodology: {
    sourceName: string;
    researchMethod: string;
    sampleSize: string;
    dataType: string;
    keyEvidence: string;
    significance: string;
  };
  delay?: number;
}

export function MethodologyCard({ methodology, delay = 0 }: MethodologyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-xl border border-border bg-card p-5 card-hover space-y-4"
    >
      <h3 className="font-serif text-lg font-semibold text-foreground">
        {methodology.sourceName}
      </h3>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <FileSearch className="h-3.5 w-3.5" />
            Research Method
          </div>
          <p className="text-sm font-medium text-foreground">{methodology.researchMethod}</p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <BarChart3 className="h-3.5 w-3.5" />
            Sample Size
          </div>
          <p className="text-sm font-medium text-foreground">{methodology.sampleSize}</p>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
            <Database className="h-3.5 w-3.5" />
            Data Type
          </div>
          <p className="text-sm font-medium text-foreground">{methodology.dataType}</p>
        </div>
      </div>

      <div className="space-y-2 pt-3 border-t border-border">
        <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Key Evidence
        </h4>
        <p className="text-sm text-foreground leading-relaxed">{methodology.keyEvidence}</p>
      </div>

      <div className="flex items-start gap-2 p-3 rounded-lg bg-secondary/50">
        <Lightbulb className="h-4 w-4 text-secondary-foreground flex-shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="text-xs font-semibold text-secondary-foreground">Why This Matters</span>
          <p className="text-sm text-secondary-foreground leading-relaxed">
            {methodology.significance}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
