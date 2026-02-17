import { motion } from "framer-motion";
import { ConfidenceMeter } from "@/components/ui/confidence-meter";
import { SourceBadge } from "@/components/ui/source-badge";
import { ChevronDown, ChevronUp, Users, Bookmark, BookmarkCheck } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ClaimCardProps {
  claim: {
    title: string;
    description: string;
    sourceType: "journal" | "book" | "news" | "academic";
    sourceName: string;
    confidence: "high" | "medium" | "low";
    statistics?: string;
    supporters?: string[];
    evidence?: string;
    warrant?: string;
    backing?: string;
  };
  variant?: "claim" | "counter";
  delay?: number;
  isBookmarked?: boolean;
  onBookmark?: () => void;
}

export function ClaimCard({ claim, variant = "claim", delay = 0, isBookmarked = false, onBookmark }: ClaimCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    onBookmark?.();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={cn(
        "rounded-xl border p-5 card-hover cursor-pointer",
        variant === "claim" 
          ? "bg-card border-border" 
          : "bg-secondary/30 border-secondary"
      )}
      onClick={() => setIsExpanded(!isExpanded)}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1 space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={cn(
                "text-xs font-semibold uppercase tracking-wide",
                variant === "claim" ? "text-primary" : "text-muted-foreground"
              )}
            >
              {variant === "claim" ? "Claim" : "Counter-Claim"}
            </span>
            <SourceBadge type={claim.sourceType} name={claim.sourceName} />
          </div>
          
          <h3 className="font-serif text-lg font-semibold text-foreground leading-snug">
            {claim.title}
          </h3>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            {claim.description}
          </p>

          {claim.statistics && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-muted/50">
              <span className="text-xs font-medium text-muted-foreground">Key Stat:</span>
              <span className="text-sm font-semibold text-foreground">{claim.statistics}</span>
            </div>
          )}

          {claim.supporters && claim.supporters.length > 0 && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Users className="h-3.5 w-3.5" />
              <span>Supported by: {claim.supporters.join(", ")}</span>
            </div>
          )}

          <ConfidenceMeter level={claim.confidence} className="max-w-xs" />
        </div>

        <div className="flex flex-col gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={handleBookmark}
            className="h-8 w-8"
          >
            {isBookmarked ? (
              <BookmarkCheck className="h-4 w-4 text-primary" />
            ) : (
              <Bookmark className="h-4 w-4" />
            )}
          </Button>
          <button className="p-1 hover:bg-muted rounded-md transition-colors">
            {isExpanded ? (
              <ChevronUp className="h-5 w-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
        </div>
      </div>

      {isExpanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-4 pt-4 border-t border-border space-y-3"
        >
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Toulmin Analysis
          </h4>
          
          {claim.evidence && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-primary">Evidence</span>
              <p className="text-sm text-foreground">{claim.evidence}</p>
            </div>
          )}
          
          {claim.warrant && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-primary">Warrant</span>
              <p className="text-sm text-foreground">{claim.warrant}</p>
            </div>
          )}
          
          {claim.backing && (
            <div className="space-y-1">
              <span className="text-xs font-medium text-primary">Backing</span>
              <p className="text-sm text-foreground">{claim.backing}</p>
            </div>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
