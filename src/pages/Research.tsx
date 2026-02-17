import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { QueryInputCard } from "@/components/research/QueryInputCard";
import { ClaimCard } from "@/components/research/ClaimCard";
import { AcademicContentCard } from "@/components/research/AcademicContentCard";
import { AcademicFilters } from "@/components/research/AcademicFilters";
import { NotesPanel } from "@/components/research/NotesPanel";
import { analyzeResearchQuery } from "@/services/openai";
import { saveQueryHistory, getUserQueryHistory } from "@/services/database";
import { useAuth } from "@/contexts/AuthContext";
import type { ResearchResponse } from "@/types/research";
import { useBookmarks } from "@/hooks/use-bookmarks";
import {
  FileText,
  Plus,
  Scale,
  Sparkles,
  User,
  AlertCircle,
  GraduationCap,
  StickyNote,
  Bookmark as BookmarkIcon,
  LogOut,
  History,
  ChevronDown,
} from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

export default function Research() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [hasResults, setHasResults] = useState(false);
  const [researchData, setResearchData] = useState<ResearchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [academicFilters, setAcademicFilters] = useState<{
    documentType: string[];
    yearFrom: number | null;
    yearTo: number | null;
  }>({ documentType: [], yearFrom: null, yearTo: null });
  const [showHistory, setShowHistory] = useState(false);
  const [queryHistory, setQueryHistory] = useState<any[]>([]);
  
  const { bookmarks, addBookmark, removeBookmark, isBookmarked } = useBookmarks();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      loadQueryHistory();
    }
  }, [user]);

  const loadQueryHistory = async () => {
    if (!user) return;
    try {
      const history = await getUserQueryHistory(user.uid);
      setQueryHistory(history);
    } catch (err) {
      console.error("Error loading history:", err);
    }
  };

  const handleAnalyze = async (newQuery: string) => {
    setQuery(newQuery);
    setIsLoading(true);
    setError(null);
    setShowHistory(false);
    
    try {
      const data = await analyzeResearchQuery(newQuery);
      setResearchData(data);
      setHasResults(true);

      // Save to Firebase
      if (user) {
        await saveQueryHistory(user.uid, newQuery, data);
        await loadQueryHistory(); // Refresh history
        toast({
          title: "Query saved",
          description: "Your research has been saved to your history.",
        });
      }
    } catch (err) {
      console.error("Error analyzing query:", err);
      setError(
        err instanceof Error 
          ? err.message 
          : "Failed to analyze query. Please check your OpenAI API key and try again."
      );
      setHasResults(false);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoadHistoryItem = (item: any) => {
    setQuery(item.query);
    setResearchData(item.response);
    setHasResults(true);
    setShowHistory(false);
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error("Error logging out:", err);
    }
  };

  // Filter academic content based on filters
  const filteredAcademicContent = useMemo(() => {
    if (!researchData?.academicContent) return [];
    
    return researchData.academicContent.filter((content) => {
      // Filter by document type
      if (academicFilters.documentType.length > 0) {
        if (!academicFilters.documentType.includes(content.documentType)) {
          return false;
        }
      }
      
      // Filter by year range
      if (academicFilters.yearFrom && content.year < academicFilters.yearFrom) {
        return false;
      }
      if (academicFilters.yearTo && content.year > academicFilters.yearTo) {
        return false;
      }
      
      return true;
    });
  }, [researchData, academicFilters]);

  const handleBookmarkClaim = (claim: any, variant: "claim" | "counterclaim") => {
    const title = claim.title;
    if (isBookmarked(title)) {
      const bookmark = bookmarks.find((b) => b.title === title);
      if (bookmark) removeBookmark(bookmark.id);
    } else {
      addBookmark({
        type: variant === "claim" ? "claim" : "counterclaim",
        title: claim.title,
        content: claim.description,
      });
    }
  };

  const handleBookmarkAcademic = (content: any) => {
    const title = content.title;
    if (isBookmarked(title)) {
      const bookmark = bookmarks.find((b) => b.title === title);
      if (bookmark) removeBookmark(bookmark.id);
    } else {
      addBookmark({
        type: "academic",
        title: content.title,
        content: content.summary,
      });
    }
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
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="hidden sm:inline-flex">
                  <History className="h-4 w-4 mr-2" />
                  History
                  <ChevronDown className="h-4 w-4 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>Query History</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {queryHistory.length > 0 ? (
                  <div className="max-h-80 overflow-y-auto">
                    {queryHistory.slice(0, 10).map((item, idx) => (
                      <DropdownMenuItem
                        key={item.id || idx}
                        onClick={() => handleLoadHistoryItem(item)}
                        className="cursor-pointer"
                      >
                        <div className="flex flex-col gap-1 w-full">
                          <span className="text-sm font-medium truncate">
                            {item.query}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {item.createdAt?.toDate?.()?.toLocaleDateString() || "Recently"}
                          </span>
                        </div>
                      </DropdownMenuItem>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 text-center text-sm text-muted-foreground">
                    No query history yet
                  </div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            
            <Button
              variant="outline"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => {
                setQuery("");
                setResearchData(null);
                setHasResults(false);
              }}
            >
              <Plus className="h-4 w-4 mr-2" />
              New Research
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center">
                    <User className="h-4 w-4 text-primary" />
                  </div>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.displayName || "User"}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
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
              {!hasResults && !isLoading && !error && (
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

              {error && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full flex items-center justify-center p-4"
                >
                  <Alert variant="destructive" className="max-w-md">
                    <AlertCircle className="h-4 w-4" />
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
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

              {hasResults && !isLoading && researchData && (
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
                        value="academic"
                        className="flex items-center gap-2 data-[state=active]:bg-background"
                      >
                        <GraduationCap className="h-4 w-4" />
                        <span className="hidden sm:inline">Academic Sources</span>
                        <span className="sm:hidden">Sources</span>
                      </TabsTrigger>
                      <TabsTrigger
                        value="notes"
                        className="flex items-center gap-2 data-[state=active]:bg-background"
                      >
                        <StickyNote className="h-4 w-4" />
                        <span className="hidden sm:inline">Notes</span>
                        <span className="sm:hidden">Notes</span>
                      </TabsTrigger>
                      <TabsTrigger
                        value="bookmarks"
                        className="flex items-center gap-2 data-[state=active]:bg-background"
                      >
                        <BookmarkIcon className="h-4 w-4" />
                        <span className="hidden sm:inline">Bookmarks</span>
                        <span className="sm:hidden">Saved</span>
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="claims" className="space-y-4">
                      <div className="space-y-3">
                        <h3 className="font-serif text-lg font-semibold text-foreground flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-primary" />
                          Supporting Claims
                        </h3>
                        {researchData.claims.map((claim, idx) => (
                          <ClaimCard
                            key={idx}
                            claim={claim}
                            variant="claim"
                            delay={idx * 0.1}
                            isBookmarked={isBookmarked(claim.title)}
                            onBookmark={() => handleBookmarkClaim(claim, "claim")}
                          />
                        ))}
                      </div>

                      <div className="h-px bg-border my-6" />

                      <div className="space-y-3">
                        <h3 className="font-serif text-lg font-semibold text-foreground flex items-center gap-2">
                          <div className="h-2 w-2 rounded-full bg-muted-foreground" />
                          Counter-Claims
                        </h3>
                        {researchData.counterClaims.map((claim, idx) => (
                          <ClaimCard
                            key={idx}
                            claim={claim}
                            variant="counter"
                            delay={idx * 0.1}
                            isBookmarked={isBookmarked(claim.title)}
                            onBookmark={() => handleBookmarkClaim(claim, "counterclaim")}
                          />
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="academic" className="space-y-4">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="font-serif text-lg font-semibold text-foreground">
                              Academic Sources
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {filteredAcademicContent.length} {filteredAcademicContent.length === 1 ? 'source' : 'sources'} • Each includes bibliography, methodology, and credibility assessment
                            </p>
                          </div>
                        </div>
                        <AcademicFilters onFilterChange={setAcademicFilters} />
                      </div>
                      {filteredAcademicContent.length > 0 ? (
                        <div className="space-y-4">
                          {filteredAcademicContent.map((content, idx) => (
                            <AcademicContentCard
                              key={content.id}
                              content={content}
                              delay={idx * 0.1}
                              isBookmarked={isBookmarked(content.title)}
                              onBookmark={() => handleBookmarkAcademic(content)}
                            />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12">
                          <GraduationCap className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-muted-foreground">
                            {researchData.academicContent && researchData.academicContent.length > 0
                              ? "No sources match your filters. Try adjusting the filters above."
                              : "No academic sources available. Try analyzing a query first."}
                          </p>
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="notes" className="space-y-4">
                      {query ? (
                        <NotesPanel query={query} />
                      ) : (
                        <div className="text-center py-12">
                          <StickyNote className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-muted-foreground">
                            Enter a research query to start taking notes.
                          </p>
                        </div>
                      )}
                    </TabsContent>

                    <TabsContent value="bookmarks" className="space-y-4">
                      {bookmarks.length > 0 ? (
                        <div className="space-y-4">
                          <p className="text-sm text-muted-foreground">
                            {bookmarks.length} saved {bookmarks.length === 1 ? 'item' : 'items'}
                          </p>
                          {bookmarks.map((bookmark) => (
                            <motion.div
                              key={bookmark.id}
                              initial={{ opacity: 0, y: 20 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="rounded-xl border border-border bg-card p-5"
                            >
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-2">
                                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">
                                      {bookmark.type}
                                    </span>
                                    <span className="text-xs text-muted-foreground">
                                      {new Date(bookmark.timestamp).toLocaleDateString()}
                                    </span>
                                  </div>
                                  <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                                    {bookmark.title}
                                  </h3>
                                  <p className="text-sm text-muted-foreground">
                                    {bookmark.content}
                                  </p>
                                </div>
                                <Button
                                  variant="ghost"
                                  size="icon"
                                  onClick={() => removeBookmark(bookmark.id)}
                                >
                                  <BookmarkIcon className="h-4 w-4 text-primary fill-primary" />
                                </Button>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-12">
                          <BookmarkIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                          <p className="text-muted-foreground">
                            No bookmarks yet. Start bookmarking claims and articles to save them here.
                          </p>
                        </div>
                      )}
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
