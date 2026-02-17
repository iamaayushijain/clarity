import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Copy, Bookmark, BookmarkCheck, FlaskConical, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import type { AcademicContent } from "@/types/research";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

interface AcademicContentCardProps {
  content: AcademicContent;
  delay?: number;
  isBookmarked?: boolean;
  onBookmark?: () => void;
}

const docTypeColors: Record<string, string> = {
  journal: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  book: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  conference: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  thesis: "bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200",
  report: "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200",
};

const biasColors = {
  low: "text-green-600 dark:text-green-400",
  medium: "text-yellow-600 dark:text-yellow-400",
  high: "text-red-600 dark:text-red-400",
};

export function AcademicContentCard({
  content,
  delay = 0,
  isBookmarked = false,
  onBookmark,
}: AcademicContentCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const { toast } = useToast();

  const handleCopyCitation = () => {
    navigator.clipboard.writeText(content.bibliography.citation);
    toast({
      title: "Citation copied!",
      description: "The citation has been copied to your clipboard.",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
    >
      <Card className="p-5 hover:shadow-md transition-all">
        <div className="space-y-4">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <Badge className={docTypeColors[content.documentType]}>
                  {content.documentType}
                </Badge>
                <Badge variant="outline">{content.year}</Badge>
                <span className="text-xs text-muted-foreground">
                  {content.citationCount} citations
                </span>
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground leading-tight">
                {content.title}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {content.authors.join(", ")} • {content.journal}
              </p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={onBookmark}
              className="flex-shrink-0"
            >
              {isBookmarked ? (
                <BookmarkCheck className="h-4 w-4 text-primary" />
              ) : (
                <Bookmark className="h-4 w-4" />
              )}
            </Button>
          </div>

          {/* Summary */}
          <div>
            <p className="text-sm text-foreground leading-relaxed">
              {content.summary}
            </p>
          </div>

          {/* Expandable Details */}
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="pt-3 border-t border-border"
            >
              <Tabs defaultValue="bibliography" className="w-full">
                <TabsList className="w-full grid grid-cols-3 mb-4">
                  <TabsTrigger value="bibliography" className="flex items-center gap-2">
                    <BookOpen className="h-4 w-4" />
                    <span className="hidden sm:inline">Bibliography</span>
                  </TabsTrigger>
                  <TabsTrigger value="methodology" className="flex items-center gap-2">
                    <FlaskConical className="h-4 w-4" />
                    <span className="hidden sm:inline">Methodology</span>
                  </TabsTrigger>
                  <TabsTrigger value="credibility" className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span className="hidden sm:inline">Credibility</span>
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="bibliography" className="space-y-4">
                  {/* Citation */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                        Citation
                      </h4>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleCopyCitation}
                      >
                        <Copy className="h-3 w-3 mr-1" />
                        Copy
                      </Button>
                    </div>
                    <p className="text-sm text-foreground bg-muted/50 p-3 rounded-lg font-mono text-xs leading-relaxed">
                      {content.bibliography.citation}
                    </p>
                  </div>

                  {/* Background */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                      Background
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {content.bibliography.background}
                    </p>
                  </div>

                  {/* Focal Points */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                      Key Findings
                    </h4>
                    <ul className="space-y-2">
                      {content.bibliography.focalPoints.map((point, idx) => (
                        <li key={idx} className="text-sm text-foreground flex items-start gap-2">
                          <span className="text-primary mt-1">•</span>
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Relevance */}
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                      Relevance
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {content.bibliography.relevance}
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="methodology" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                        Research Method
                      </h4>
                      <p className="text-sm text-foreground">{content.methodology.researchMethod}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                        Sample Size
                      </h4>
                      <p className="text-sm text-foreground">{content.methodology.sampleSize}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                        Data Type
                      </h4>
                      <p className="text-sm text-foreground">{content.methodology.dataType}</p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                      Key Evidence
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {content.methodology.keyEvidence}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                      Significance & Limitations
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {content.methodology.significance}
                    </p>
                  </div>
                </TabsContent>

                <TabsContent value="credibility" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                        Publication Date
                      </h4>
                      <p className="text-sm text-foreground">{content.credibility.publicationDate}</p>
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                        Potential Bias
                      </h4>
                      <p className={`text-sm font-semibold ${biasColors[content.credibility.potentialBias]}`}>
                        {content.credibility.potentialBias.toUpperCase()}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                      Author Background
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {content.credibility.authorBackground}
                    </p>
                  </div>

                  {content.credibility.politicalLeaning && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                        Political Leaning
                      </h4>
                      <p className="text-sm text-foreground leading-relaxed">
                        {content.credibility.politicalLeaning}
                      </p>
                    </div>
                  )}

                  {content.credibility.economicContext && (
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                        Economic Context
                      </h4>
                      <p className="text-sm text-foreground leading-relaxed">
                        {content.credibility.economicContext}
                      </p>
                    </div>
                  )}

                  <div>
                    <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                      Bias Assessment
                    </h4>
                    <p className="text-sm text-foreground leading-relaxed">
                      {content.credibility.biasExplanation}
                    </p>
                  </div>
                </TabsContent>
              </Tabs>

              {/* Links */}
              {(content.doi || content.url) && (
                <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                  {content.doi && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={`https://doi.org/${content.doi}`} target="_blank" rel="noopener noreferrer">
                        View DOI
                      </a>
                    </Button>
                  )}
                  {content.url && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={content.url} target="_blank" rel="noopener noreferrer">
                        View Article
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </motion.div>
          )}

          {/* Expand Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            className="w-full flex items-center justify-center gap-2"
          >
            {isExpanded ? (
              <>
                <ChevronUp className="h-4 w-4" />
                Show Less
              </>
            ) : (
              <>
                <ChevronDown className="h-4 w-4" />
                View Bibliography, Methodology & Credibility
              </>
            )}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}
