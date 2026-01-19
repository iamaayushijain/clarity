import { motion } from "framer-motion";
import { BookOpen, Calendar, Quote, Users } from "lucide-react";

interface BibliographyCardProps {
  article: {
    title: string;
    authors: string[];
    journal: string;
    year: number;
    citationCount: number;
    summary: string;
    background: string;
    focalPoints: string[];
    relevance: string;
  };
  delay?: number;
}

export function BibliographyCard({ article, delay = 0 }: BibliographyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="rounded-xl border border-border bg-card p-5 card-hover space-y-4"
    >
      <div className="space-y-2">
        <h3 className="font-serif text-lg font-semibold text-foreground leading-snug">
          {article.title}
        </h3>
        
        <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {article.authors.join(", ")}
          </span>
          <span className="flex items-center gap-1">
            <BookOpen className="h-3.5 w-3.5" />
            {article.journal}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {article.year}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
          <Quote className="h-3 w-3" />
          {article.citationCount.toLocaleString()} citations
        </div>
      </div>

      <div className="space-y-3 pt-2 border-t border-border">
        <div className="space-y-1">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Summary
          </h4>
          <p className="text-sm text-foreground leading-relaxed">{article.summary}</p>
        </div>

        <div className="space-y-1">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Background
          </h4>
          <p className="text-sm text-muted-foreground leading-relaxed">{article.background}</p>
        </div>

        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Key Focal Points
          </h4>
          <ul className="space-y-1.5">
            {article.focalPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-foreground">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-1 pt-2 border-t border-border">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            Relevance to Your Topic
          </h4>
          <p className="text-sm text-secondary-foreground bg-secondary/50 rounded-lg p-3 leading-relaxed">
            {article.relevance}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
