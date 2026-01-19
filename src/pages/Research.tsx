import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { QueryInputCard } from "@/components/research/QueryInputCard";
import { ClaimCard } from "@/components/research/ClaimCard";
import { BibliographyCard } from "@/components/research/BibliographyCard";
import { MethodologyCard } from "@/components/research/MethodologyCard";
import { CredibilityCard } from "@/components/research/CredibilityCard";
import {
  mockClaims,
  mockCounterClaims,
  mockBibliography,
  mockMethodology,
  mockCredibility,
} from "@/data/mockResearchData";
import {
  AlertTriangle,
  BookOpen,
  FileText,
  FlaskConical,
  Plus,
  Scale,
  Sparkles,
  User,
} from "lucide-react";

export default function Research() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasResults, setHasResults] = useState(false);

  const handleAnalyze = (newQuery: string) => {
    setQuery(newQuery);
    setIsLoading(true);
    
    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
      setHasResults(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-serif text-xl font-semibold text-foreground">
              Clarity
            </span>
          </Link>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="hidden sm:inline-flex">
              <Plus className="h-4 w-4 mr-2" />
              New Research
            </Button>
            <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="h-4 w-4 text-primary" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[400px_1fr] gap-8">
          {/* Left Panel - Query Input */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <QueryInputCard onAnalyze={handleAnalyze} isLoading={isLoading} />

            {query && hasResults && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 rounded-xl border border-border bg-card"
              >
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-2">
                  Current Query
                </h4>
                <p className="text-sm text-foreground leading-relaxed">{query}</p>
              </motion.div>
            )}
          </div>

          {/* Right Panel - Output Viewer */}
          <div className="min-h-[600px]">
            <AnimatePresence mode="wait">
              {!hasResults && !isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center"
                >
                  <div className="text-center max-w-md">
                    <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
                      <FileText className="h-8 w-8 text-muted-foreground" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                      Ready to research
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Enter a question or topic on the left to analyze claims,
                      find credible sources, and build your bibliography.
                    </p>
                  </div>
                </motion.div>
              )}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center"
                >
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4"
                    >
                      <Sparkles className="h-8 w-8 text-primary" />
                    </motion.div>
                    <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                      Analyzing your research topic
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      Finding claims, counter-claims, and credible sources...
                    </p>
                  </div>
                </motion.div>
              )}

              {hasResults && !isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <Tabs defaultValue="claims" className="w-full">
                    <TabsList className="w-full justify-start bg-muted/50 p-1 rounded-xl mb-6">
                      <TabsTrigger
                        value="claims"
                        className="flex items-center gap-2 data-[state=active]:bg-background"
                      >
                        <Scale className="h-4 w-4" />
                        <span className="hidden sm:inline">Claims & Counter-Claims</span>
                        <span className="sm:hidden">Claims</span>
                      </TabsTrigger>
                      <TabsTrigger
                        value="bibliography"
                        className="flex items-center gap-2 data-[state=active]:bg-background"
                      >
                        <BookOpen className="h-4 w-4" />
                        <span className="hidden sm:inline">Bibliography</span>
                        <span className="sm:hidden">Sources</span>
                      </TabsTrigger>
                      <TabsTrigger
                        value="methodology"
                        className="flex items-center gap-2 data-[state=active]:bg-background"
                      >
                        <FlaskConical className="h-4 w-4" />
                        <span className="hidden sm:inline">Methodology</span>
                        <span className="sm:hidden">Methods</span>
                      </TabsTrigger>
                      <TabsTrigger
                        value="credibility"
                        className="flex items-center gap-2 data-[state=active]:bg-background"
                      >
                        <AlertTriangle className="h-4 w-4" />
                        <span className="hidden sm:inline">Credibility & Bias</span>
                        <span className="sm:hidden">Bias</span>
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="claims" className="space-y-4">
                      <div className="space-y-3">
                        <h3 className="font-serif text-lg font-semibold text-foreground flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          Supporting Claims
                        </h3>
                        {mockClaims.map((claim, idx) => (
                          <ClaimCard
                            key={idx}
                            claim={claim}
                            variant="claim"
                            delay={idx * 0.1}
                          />
                        ))}
                      </div>

                      <div className="h-px bg-border my-6" />

                      <div className="space-y-3">
                        <h3 className="font-serif text-lg font-semibold text-foreground flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-muted-foreground" />
                          Counter-Claims
                        </h3>
                        {mockCounterClaims.map((claim, idx) => (
                          <ClaimCard
                            key={idx}
                            claim={claim}
                            variant="counter"
                            delay={idx * 0.1}
                          />
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="bibliography" className="space-y-4">
                      <p className="text-sm text-muted-foreground mb-4">
                        {mockBibliography.length} sources found • Ready to cite
                      </p>
                      {mockBibliography.map((article, idx) => (
                        <BibliographyCard
                          key={idx}
                          article={article}
                          delay={idx * 0.1}
                        />
                      ))}
                    </TabsContent>

                    <TabsContent value="methodology" className="space-y-4">
                      <p className="text-sm text-muted-foreground mb-4">
                        Understand how each study was conducted
                      </p>
                      <div className="grid gap-4">
                        {mockMethodology.map((method, idx) => (
                          <MethodologyCard
                            key={idx}
                            methodology={method}
                            delay={idx * 0.1}
                          />
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="credibility" className="space-y-4">
                      <p className="text-sm text-muted-foreground mb-4">
                        Assess source reliability and potential bias
                      </p>
                      <div className="grid gap-4">
                        {mockCredibility.map((source, idx) => (
                          <CredibilityCard
                            key={idx}
                            source={source}
                            delay={idx * 0.1}
                          />
                        ))}
                      </div>
                    </TabsContent>
                  </Tabs>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}
