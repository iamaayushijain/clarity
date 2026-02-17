// TypeScript types for OpenAI Research Response

export interface Claim {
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
}

export interface BibliographyItem {
  title: string;
  authors: string[];
  journal: string;
  year: number;
  citationCount: number;
  summary: string;
  background: string;
  focalPoints: string[];
  relevance: string;
  documentType?: "journal" | "book" | "conference" | "thesis" | "report";
  doi?: string;
  url?: string;
}

export interface AcademicContent {
  id: string;
  title: string;
  authors: string[];
  journal: string;
  year: number;
  documentType: "journal" | "book" | "conference" | "thesis" | "report";
  citationCount: number;
  summary: string;
  bibliography: {
    citation: string;
    background: string;
    focalPoints: string[];
    relevance: string;
  };
  methodology: {
    researchMethod: string;
    sampleSize: string;
    dataType: string;
    keyEvidence: string;
    significance: string;
  };
  credibility: {
    publicationDate: string;
    authorBackground: string;
    politicalLeaning?: string;
    economicContext?: string;
    potentialBias: "low" | "medium" | "high";
    biasExplanation: string;
  };
  doi?: string;
  url?: string;
}

export interface Methodology {
  sourceName: string;
  researchMethod: string;
  sampleSize: string;
  dataType: string;
  keyEvidence: string;
  significance: string;
}

export interface Credibility {
  journalName: string;
  publicationDate: string;
  citationCount: number;
  authorBackground: string;
  politicalLeaning?: string;
  economicContext?: string;
  potentialBias: "low" | "medium" | "high";
  biasExplanation: string;
}

export interface BookmarkItem {
  id: string;
  type: "claim" | "counterclaim" | "academic";
  title: string;
  content: string;
  timestamp: number;
}

export interface ResearchResponse {
  claims: Claim[];
  counterClaims: Claim[];
  academicContent: AcademicContent[];
}
