import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Search, Sparkles } from "lucide-react";
import { useState } from "react";

interface QueryInputCardProps {
  onAnalyze: (query: string) => void;
  isLoading?: boolean;
}

export function QueryInputCard({ onAnalyze, isLoading }: QueryInputCardProps) {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onAnalyze(query);
    }
  };

  const exampleQueries = [
    "Is social media harmful to teenagers?",
    "Does remote work improve productivity?",
    "Are electric vehicles truly eco-friendly?",
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="rounded-2xl border border-border bg-card p-6 shadow-card space-y-5"
    >
      <div className="space-y-1">
        <h2 className="font-serif text-2xl font-semibold text-foreground">
          Start your research
        </h2>
        <p className="text-sm text-muted-foreground">
          Enter a question, claim to verify, or research topic
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="relative">
          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your question or topic here…"
            className="w-full min-h-[120px] p-4 rounded-xl border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent resize-none text-sm leading-relaxed"
          />
          <div className="absolute bottom-3 right-3">
            <Search className="h-5 w-5 text-muted-foreground/50" />
          </div>
        </div>

        <Button
          type="submit"
          disabled={!query.trim() || isLoading}
          className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg transition-all"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
              Analyzing...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              Analyze Credibility
            </span>
          )}
        </Button>
      </form>

      <div className="space-y-2 pt-2">
        <p className="text-xs font-medium text-muted-foreground">Try an example:</p>
        <div className="flex flex-wrap gap-2">
          {exampleQueries.map((example, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setQuery(example)}
              className="px-3 py-1.5 rounded-full text-xs font-medium bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground transition-colors"
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
