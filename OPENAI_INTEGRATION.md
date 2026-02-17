# OpenAI Integration Documentation

## Overview

This application integrates with OpenAI's API to analyze research queries and provide comprehensive, balanced analysis including claims, counter-claims, bibliography, methodology assessment, and credibility analysis.

## Architecture

### Files Structure

```
src/
├── services/
│   └── openai.ts          # OpenAI API integration and prompt engineering
├── types/
│   └── research.ts        # TypeScript interfaces for API responses
└── pages/
    └── Research.tsx       # Main research page with OpenAI integration
```

## How It Works

### 1. User Flow

1. User enters a research query in the `QueryInputCard` component
2. Query is sent to `analyzeResearchQuery()` function
3. OpenAI processes the query using GPT-4o-mini
4. Structured JSON response is returned
5. UI displays results across 4 tabs: Claims, Bibliography, Methodology, and Credibility

### 2. OpenAI Configuration

**Model**: `gpt-4o-mini` (cheapest option)

**Key Features**:
- JSON mode enabled for structured responses
- Temperature: 0.7 (balanced creativity and consistency)
- Browser mode enabled (for frontend integration)

### 3. Prompt Engineering

The system uses a comprehensive two-part prompt:

#### System Prompt (`RESEARCH_SYSTEM_PROMPT`)
Instructs the AI to:
- Act as an expert research assistant
- Analyze queries thoroughly
- Find credible academic sources
- Provide balanced analysis (both supporting and opposing views)
- Return strictly formatted JSON
- Be objective and assess bias fairly

#### JSON Structure Prompt (`JSON_STRUCTURE_PROMPT`)
Provides exact JSON schema with examples for:
- Claims (supporting arguments)
- Counter-claims (opposing arguments)
- Bibliography (academic sources)
- Methodology (research methods analysis)
- Credibility (bias and reliability assessment)

### 4. Response Structure

```typescript
interface ResearchResponse {
  claims: Claim[];              // 3-5 supporting claims
  counterClaims: Claim[];       // 3-5 counter-claims
  bibliography: BibliographyItem[]; // 3-5 academic sources
  methodology: Methodology[];   // 3-5 methodology assessments
  credibility: Credibility[];   // 3-5 credibility analyses
}
```

## Data Types

### Claim/Counter-Claim
```typescript
{
  title: string;
  description: string;
  sourceType: "journal" | "book" | "news" | "academic";
  sourceName: string;
  confidence: "high" | "medium" | "low";
  statistics?: string;
  supporters?: string[];
  evidence?: string;
  warrant?: string;      // Toulmin model
  backing?: string;      // Toulmin model
}
```

### Bibliography Item
```typescript
{
  title: string;
  authors: string[];
  journal: string;
  year: number;
  citationCount: number;
  summary: string;
  background: string;
  focalPoints: string[];
  relevance: string;
}
```

### Methodology
```typescript
{
  sourceName: string;
  researchMethod: string;
  sampleSize: string;
  dataType: string;
  keyEvidence: string;
  significance: string;
}
```

### Credibility
```typescript
{
  journalName: string;
  publicationDate: string;
  citationCount: number;
  authorBackground: string;
  politicalLeaning?: string;
  economicContext?: string;
  potentialBias: "low" | "medium" | "high";
  biasExplanation: string;
}
```

## Setup Instructions

### 1. Get OpenAI API Key
- Visit [OpenAI Platform](https://platform.openai.com/api-keys)
- Create an account or sign in
- Generate a new API key
- Copy the key (starts with `sk-`)

### 2. Configure Environment
```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your key
VITE_OPENAI_API_KEY=sk-your-actual-key-here
```

### 3. Run the Application
```bash
npm run dev
```

## Cost Estimation

**Model**: GPT-4o-mini
- Input: ~$0.150 per 1M tokens
- Output: ~$0.600 per 1M tokens

**Typical Query Cost**:
- System prompt: ~800 tokens
- User query: ~50-200 tokens
- Response: ~2000-3000 tokens
- **Cost per query**: ~$0.002-0.003 (less than 1 cent)

## Error Handling

The application handles several error cases:

1. **Missing API Key**: Shows error message prompting user to add key
2. **Invalid API Key**: OpenAI returns 401 error
3. **Rate Limiting**: OpenAI returns 429 error
4. **Invalid Response**: Validates JSON structure
5. **Network Errors**: Catches and displays connection issues

## Security Considerations

⚠️ **Important**: This implementation calls OpenAI directly from the frontend for simplicity.

**Current Setup** (Development):
- API key exposed in browser
- Suitable for testing and development
- Uses `dangerouslyAllowBrowser: true`

**Production Recommendations**:
1. Create a backend API endpoint
2. Store API key on server
3. Implement rate limiting
4. Add authentication
5. Monitor usage and costs

## Example Usage

```typescript
import { analyzeResearchQuery } from "@/services/openai";

const handleAnalyze = async (query: string) => {
  try {
    const data = await analyzeResearchQuery(query);
    console.log(data.claims);        // Supporting claims
    console.log(data.counterClaims); // Opposing views
    console.log(data.bibliography);  // Sources
  } catch (error) {
    console.error("Analysis failed:", error);
  }
};
```

## Customization

### Adjust Response Length
Edit the user message in `openai.ts`:
```typescript
content: `Analyze this research query and return the JSON response with 5-10 items for each category:\n\n"${query}"`,
```

### Change Model
```typescript
model: "gpt-4o",  // More powerful but more expensive
```

### Adjust Temperature
```typescript
temperature: 0.3,  // More consistent (lower creativity)
temperature: 0.9,  // More creative (less consistent)
```

### Modify Prompt
Edit `RESEARCH_SYSTEM_PROMPT` in `openai.ts` to change:
- Analysis style
- Focus areas
- Output format
- Bias towards certain perspectives

## Troubleshooting

### "No response from OpenAI"
- Check API key is valid
- Verify internet connection
- Check OpenAI service status

### "Invalid response structure"
- AI didn't return valid JSON
- Retry the query
- Check prompt modifications

### Rate Limiting
- Wait before retrying
- Implement exponential backoff
- Upgrade OpenAI plan

### CORS Errors
- Expected with frontend implementation
- OpenAI SDK handles this
- For production, use backend proxy

## Future Enhancements

1. **Caching**: Store responses to reduce API calls
2. **Backend Integration**: Move API calls to server
3. **Streaming**: Stream responses for faster UX
4. **Source Validation**: Verify citations exist
5. **Export Features**: Download as PDF/BibTeX
6. **History**: Save past research queries
7. **Collaboration**: Share research with others
