export const mockClaims = [
  {
    title: "Social media usage correlates with increased anxiety in adolescents",
    description:
      "Multiple longitudinal studies have found a significant correlation between time spent on social media platforms and self-reported anxiety levels among teenagers aged 13-18.",
    sourceType: "journal" as const,
    sourceName: "Journal of Adolescent Health",
    confidence: "high" as const,
    statistics: "41% increase in anxiety symptoms (2012-2022)",
    supporters: ["Dr. Jean Twenge", "American Psychological Association"],
    evidence:
      "Large-scale surveys of over 500,000 adolescents showing correlation between screen time and mental health outcomes.",
    warrant:
      "Correlation studies with large sample sizes provide reliable indicators of population-level trends.",
    backing:
      "The methodology has been replicated across multiple countries with consistent results.",
  },
  {
    title: "The relationship between social media and teen mental health is complex and not solely negative",
    description:
      "Research suggests that moderate social media use can provide social support, community building, and identity exploration opportunities that may benefit mental health.",
    sourceType: "academic" as const,
    sourceName: "Oxford Internet Institute",
    confidence: "medium" as const,
    statistics: "Only 0.4% of wellbeing variance explained by social media",
    supporters: ["Dr. Andrew Przybylski", "Prof. Amy Orben"],
    evidence:
      "Meta-analysis of 72 studies showing small effect sizes when rigorous methodology is applied.",
    warrant:
      "Effect sizes must be considered alongside statistical significance to understand real-world impact.",
    backing:
      "Pre-registered studies with transparent methodologies yield more conservative estimates.",
  },
];

export const mockCounterClaims = [
  {
    title: "Social media may not be the primary driver of teen mental health decline",
    description:
      "Several researchers argue that broader societal factors—economic uncertainty, academic pressure, and reduced sleep—may play equal or greater roles in adolescent mental health trends.",
    sourceType: "book" as const,
    sourceName: "The Coddling of the American Mind",
    confidence: "medium" as const,
    statistics: "Sleep deprivation affects 70% of high school students",
    supporters: ["Dr. Candice Odgers", "Dr. Laurence Steinberg"],
    evidence:
      "Studies controlling for confounding variables show weakened social media effects.",
    warrant:
      "Correlation does not imply causation; multiple factors likely contribute to mental health outcomes.",
    backing:
      "Historical patterns show generational mental health concerns predating social media.",
  },
];

export const mockBibliography = [
  {
    title: "Increases in Depressive Symptoms, Suicide-Related Outcomes, and Suicide Rates Among U.S. Adolescents After 2010",
    authors: ["Jean M. Twenge", "Thomas E. Joiner", "Megan L. Rogers", "Gabrielle N. Martin"],
    journal: "Clinical Psychological Science",
    year: 2018,
    citationCount: 1847,
    summary:
      "This study analyzed data from over 500,000 adolescents and found that depressive symptoms, suicide-related outcomes, and suicide rates increased among adolescents and young adults between 2010 and 2015.",
    background:
      "The research builds on previous work examining generational differences in mental health and seeks to identify potential contributing factors to observed increases.",
    focalPoints: [
      "Significant increase in depressive symptoms after 2010",
      "Correlation between new media screen time and depressive symptoms",
      "Girls showed larger increases than boys",
    ],
    relevance:
      "Directly addresses your research question by providing large-scale quantitative data on the temporal relationship between smartphone adoption and adolescent mental health outcomes.",
  },
  {
    title: "The Association Between Adolescent Well-Being and Digital Technology Use",
    authors: ["Amy Orben", "Andrew K. Przybylski"],
    journal: "Nature Human Behaviour",
    year: 2019,
    citationCount: 982,
    summary:
      "Using large datasets from Ireland, the US, and the UK, this study found that technology use explains at most 0.4% of the variation in adolescent well-being.",
    background:
      "The authors applied Specification Curve Analysis to examine the robustness of screen time and well-being associations across many possible analytical approaches.",
    focalPoints: [
      "Effect sizes are smaller than commonly reported",
      "Technology effects are comparable to eating potatoes or wearing glasses",
      "Results vary significantly based on analytical choices",
    ],
    relevance:
      "Provides important methodological context for evaluating claims about social media harm, suggesting effects may be overstated in some research.",
  },
  {
    title: "Social Media Use and Adolescent Mental Health: Findings From the UK Millennium Cohort Study",
    authors: ["Yvonne Kelly", "Afshin Zilanawala", "Cara Booker", "Amanda Sacker"],
    journal: "The Lancet: EClinicalMedicine",
    year: 2019,
    citationCount: 634,
    summary:
      "This study found that social media use is associated with poorer mental health in adolescents, with stronger effects observed for girls than boys.",
    background:
      "Using nationally representative longitudinal data, researchers examined mechanisms linking social media to mental health outcomes.",
    focalPoints: [
      "Cyberbullying and sleep disruption mediate the relationship",
      "Physical activity and self-esteem also play mediating roles",
      "Gender differences are significant and consistent",
    ],
    relevance:
      "Identifies potential mechanisms through which social media might affect mental health, offering targets for intervention and policy.",
  },
];

export const mockMethodology = [
  {
    sourceName: "Twenge et al. (2018) - Clinical Psychological Science",
    researchMethod: "Longitudinal Survey Analysis",
    sampleSize: "506,820 adolescents",
    dataType: "Self-reported survey data (Monitoring the Future)",
    keyEvidence:
      "After 2010, adolescents who spent more time on electronic communication and screens were more likely to report mental health issues.",
    significance:
      "The massive sample size provides high statistical power, though reliance on self-report measures may introduce bias.",
  },
  {
    sourceName: "Orben & Przybylski (2019) - Nature Human Behaviour",
    researchMethod: "Specification Curve Analysis",
    sampleSize: "355,358 adolescents (across 3 datasets)",
    dataType: "Secondary analysis of existing survey data",
    keyEvidence:
      "Across all possible analytical specifications, technology use accounted for less than 1% of variance in well-being.",
    significance:
      "This innovative methodology reveals how researcher degrees of freedom can inflate effect sizes in this research area.",
  },
  {
    sourceName: "Kelly et al. (2019) - Lancet EClinicalMedicine",
    researchMethod: "Structural Equation Modeling",
    sampleSize: "10,904 14-year-olds",
    dataType: "Nationally representative cohort data (UK)",
    keyEvidence:
      "Social media use was associated with increased online harassment, poor sleep, low self-esteem, and poor body image.",
    significance:
      "The use of path analysis helps identify causal mechanisms rather than just correlations.",
  },
];

export const mockCredibility = [
  {
    journalName: "Clinical Psychological Science",
    publicationDate: "November 2017",
    citationCount: 1847,
    authorBackground:
      "Jean Twenge is a Professor of Psychology at San Diego State University, specializing in generational differences and cultural change.",
    politicalLeaning: "Center-left academic perspective",
    economicContext: "Research funded by standard academic grants",
    potentialBias: "medium" as const,
    biasExplanation:
      "Author has previously published books critical of technology, which may predispose interpretations. However, methodology is transparent and data is publicly available.",
  },
  {
    journalName: "Nature Human Behaviour",
    publicationDate: "January 2019",
    citationCount: 982,
    authorBackground:
      "Andrew Przybylski is Director of Research at the Oxford Internet Institute, focusing on technology's impact on well-being.",
    politicalLeaning: "Centrist academic perspective",
    economicContext: "Independent research funding; no industry ties",
    potentialBias: "low" as const,
    biasExplanation:
      "Pre-registered study with open data and code. Authors have been consistent in calling for better methodology across all positions in this debate.",
  },
  {
    journalName: "The Lancet: EClinicalMedicine",
    publicationDate: "August 2019",
    citationCount: 634,
    authorBackground:
      "Yvonne Kelly is Professor of Lifecourse Epidemiology at University College London, specializing in child health inequalities.",
    politicalLeaning: "Academic/public health perspective",
    economicContext: "UK Economic and Social Research Council funding",
    potentialBias: "low" as const,
    biasExplanation:
      "Large, nationally representative sample with clear methodology. Authors acknowledge limitations and avoid causal claims.",
  },
];
