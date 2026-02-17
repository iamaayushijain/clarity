import OpenAI from "openai";
import type { ResearchResponse } from "@/types/research";

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true, // Note: For production, use a backend proxy
});

const RESEARCH_SYSTEM_PROMPT = `You are an expert research assistant that analyzes academic claims, sources, and credibility. 

Your task is to:
1. Analyze the user's research query thoroughly
2. Find and evaluate credible academic sources, research papers, and expert opinions
3. Identify both supporting claims AND counter-claims to provide balanced analysis
4. Assess methodology, credibility, and potential bias of sources
5. Return STRICTLY formatted JSON with NO additional text or explanation

IMPORTANT RULES:
- Return ONLY valid JSON, no markdown, no code blocks, no explanations
- Be objective and balanced - include both supporting and opposing viewpoints
- Use real academic sources, journals, and researchers when possible
- Provide specific statistics, sample sizes, and evidence
- Assess bias fairly and explain your reasoning
- Return 7-8 items for academicContent and counterClaims categories
- Return 3-5 items for claims category
- Each academicContent item MUST include complete bibliography, methodology, and credibility sections`;

const JSON_STRUCTURE_PROMPT = `Return JSON in this EXACT structure:

{
  "claims": [
    {
      "title": "Clear, concise claim statement",
      "description": "Detailed explanation of the claim with context",
      "sourceType": "journal" | "book" | "news" | "academic",
      "sourceName": "Name of journal, book, or publication",
      "confidence": "high" | "medium" | "low",
      "statistics": "Key statistic or data point (optional)",
      "supporters": ["Name of researcher/expert", "Organization name"],
      "evidence": "Description of evidence supporting this claim",
      "warrant": "Logical connection between evidence and claim",
      "backing": "Additional support for the warrant"
    }
  ],
  "counterClaims": [
    // Same structure as claims - arguments AGAINST the main query
  ],
  "academicContent": [
    {
      "id": "unique-id",
      "title": "Full article title",
      "authors": ["Author 1", "Author 2"],
      "journal": "Journal name",
      "year": 2023,
      "documentType": "journal" | "book" | "conference" | "thesis" | "report",
      "citationCount": 500,
      "summary": "Comprehensive summary of the article",
      "bibliography": {
        "citation": "Full formatted citation (APA style)",
        "background": "Context and motivation for the research",
        "focalPoints": ["Key finding 1", "Key finding 2", "Key finding 3"],
        "relevance": "Why this source is relevant to the research query"
      },
      "methodology": {
        "researchMethod": "Type of study (e.g., Longitudinal Survey, Meta-analysis, RCT)",
        "sampleSize": "Number of participants or data points",
        "dataType": "Type of data collected (e.g., Self-reported, Observational)",
        "keyEvidence": "Main finding or evidence from this methodology",
        "significance": "Why this methodology matters and any limitations"
      },
      "credibility": {
        "publicationDate": "Month Year",
        "authorBackground": "Brief description of author's credentials and expertise",
        "politicalLeaning": "Political or ideological perspective if relevant (optional)",
        "economicContext": "Funding sources or economic influences (optional)",
        "potentialBias": "low" | "medium" | "high",
        "biasExplanation": "Explanation of bias assessment and reasoning"
      },
      "doi": "DOI if available",
      "url": "URL if available"
    }
  ]
}`;

export async function analyzeResearchQuery(
  query: string
): Promise<ResearchResponse> {
  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: RESEARCH_SYSTEM_PROMPT + "\n\n" + JSON_STRUCTURE_PROMPT,
        },
        {
          role: "user",
          content: `Analyze this research query and return the JSON response with 7-8 items for academicContent and counterClaims, and 3-5 items for claims:\n\n"${query}"`,
        },
      ],
      temperature: 0.7,
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0]?.message?.content;
    
    if (!content) {
      throw new Error("No response from OpenAI");
    }

    const parsedResponse: ResearchResponse = JSON.parse(content);

    // Validate the response has the required structure
    if (
      !parsedResponse.claims ||
      !parsedResponse.counterClaims ||
      !parsedResponse.academicContent
    ) {
      throw new Error("Invalid response structure from OpenAI");
    }

    return parsedResponse;
  } catch (error) {
    console.error("Error calling OpenAI API:", error);
    throw error;
  }
}
