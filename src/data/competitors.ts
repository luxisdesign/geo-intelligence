export interface Competitor {
  id: string;
  name: string;
  url?: string;
  category: string;
  focus: string;
  keyFeatures: string[];
  marketPosition: string;
  monthlyVisits?: string;
  trustScore?: number;
  geoCapabilities: string[];
  pricing?: string;
  founded?: string;
  location?: string;
}

export interface MarketInsight {
  category: string;
  insight: string;
  impact: 'high' | 'medium' | 'low';
  trend: 'growing' | 'stable' | 'declining';
}

export const competitors: Competitor[] = [
  {
    id: 'rankscale',
    name: 'Rankscale',
    url: 'https://rankscale.ai',
    category: 'GEO Analytics Platforms',
    focus: 'AI search visibility optimization',
    keyFeatures: [
      'Brand visibility tracking in AI responses',
      'Sentiment analysis across AI platforms',
      'Citation tracking in ChatGPT, Perplexity, Gemini',
      'Competitor benchmarking'
    ],
    marketPosition: 'Early leader in GEO analytics',
    trustScore: 8,
    geoCapabilities: [
      'Multi-platform AI search tracking',
      'Real-time visibility monitoring',
      'Citation gap analysis',
      'AI response sentiment tracking'
    ],
    pricing: 'Freemium model'
  },
  {
    id: 'xfunnel',
    name: 'xfunnel AI',
    url: 'https://www.xfunnel.ai',
    category: 'AI Search Optimization',
    focus: 'Brand visibility analysis across AI search engines',
    keyFeatures: [
      'AI search visibility tracking',
      'Competitive intelligence for GEO',
      'Market insights across AI platforms',
      'Early-funnel content optimization'
    ],
    marketPosition: 'Specialized GEO measurement platform',
    trustScore: 8,
    geoCapabilities: [
      'AI search engine analysis',
      'Content citation tracking',
      'Visibility measurement',
      'Competitor comparison'
    ],
    pricing: 'Free AI Search Audit + Premium plans'
  },
  {
    id: 'writesonic-geo',
    name: 'Writesonic GEO',
    url: 'https://writesonic.com/generative-engine-optimization-geo',
    category: 'AI Content Optimization',
    focus: 'Content optimization for AI search',
    keyFeatures: [
      'GEO content creation',
      'AI search optimization',
      'Content strategy for AI platforms',
      'Multi-model AI integration'
    ],
    marketPosition: 'Content-focused GEO solution',
    trustScore: 7,
    geoCapabilities: [
      'AI-optimized content generation',
      'GEO strategy recommendations',
      'Content performance tracking',
      'Multi-platform optimization'
    ]
  },
  {
    id: 'semrush-aio',
    name: 'Semrush Enterprise AIO',
    category: 'Traditional SEO + GEO',
    focus: 'AI search monitoring and traditional SEO',
    keyFeatures: [
      'Brand visibility in AI content',
      'Competitor AI analysis',
      'Traditional SEO + GEO integration',
      'Enterprise-grade analytics'
    ],
    marketPosition: 'Established SEO player expanding to GEO',
    trustScore: 9,
    geoCapabilities: [
      'AI content visibility tracking',
      'Hybrid SEO/GEO strategies',
      'Enterprise reporting',
      'Multi-platform monitoring'
    ]
  },
  {
    id: 'profound',
    name: 'Profound',
    url: 'https://www.tryprofound.com',
    category: 'GEO Analytics Platforms',
    focus: 'AI search visibility optimization',
    keyFeatures: [
      'Brand visibility tracking in AI responses',
      'Model output tracking',
      'Publisher influence analysis',
      'Sentiment tracking across LLMs'
    ],
    marketPosition: 'Emerging GEO platform',
    trustScore: 7,
    geoCapabilities: [
      'AI response monitoring',
      'Brand sentiment analysis',
      'Citation source tracking',
      'Model behavior analysis'
    ]
  }
];

export const aiPlatforms = [
  { name: 'ChatGPT', visits: '3.8B', company: 'OpenAI', model: 'GPT-4' },
  { name: 'DeepSeek', visits: '277M', company: 'DeepSeek', model: 'DeepSeek-V3' },
  { name: 'Google Gemini', visits: '268M', company: 'Google', model: 'Gemini Pro' },
  { name: 'Perplexity AI', visits: '100M', company: 'Perplexity', model: 'Multiple LLMs' },
  { name: 'Claude', visits: '77M', company: 'Anthropic', model: 'Claude 3.5' },
  { name: 'Microsoft Copilot', visits: '67M', company: 'Microsoft', model: 'GPT-4' }
];

export const marketInsights: MarketInsight[] = [
  {
    category: 'Market Size',
    insight: 'Traditional SEO market worth $80+ billion is being disrupted by GEO',
    impact: 'high',
    trend: 'growing'
  },
  {
    category: 'User Behavior', 
    insight: '35% of Gen Z uses AI tools as first research stop vs 19% millennials',
    impact: 'high',
    trend: 'growing'
  },
  {
    category: 'Search Evolution',
    insight: 'LLM traffic predicted to overtake Google search by end of 2027',
    impact: 'high',
    trend: 'growing'
  },
  {
    category: 'Content Strategy',
    insight: 'Reddit citations in AI overviews surged 450% in 3 months',
    impact: 'medium',
    trend: 'growing'
  },
  {
    category: 'Technical Implementation',
    insight: 'llms.txt adoption growing for structured AI content delivery',
    impact: 'medium',
    trend: 'growing'
  },
  {
    category: 'Business Model',
    insight: 'Most GEO platforms use freemium models with enterprise upsells',
    impact: 'medium',
    trend: 'stable'
  }
];

export const geoStrategies = [
  {
    strategy: 'Citation Gap Analysis',
    description: 'Identify content gaps where competitors are cited but you are not',
    priority: 'high',
    effort: 'medium',
    impact: 'high'
  },
  {
    strategy: 'Structured Data Optimization',
    description: 'Implement schema markup and llms.txt for better AI understanding',
    priority: 'high',
    effort: 'low',
    impact: 'high'
  },
  {
    strategy: 'Multi-Platform Content Strategy',
    description: 'Optimize content for ChatGPT, Perplexity, Gemini, and Claude',
    priority: 'high',
    effort: 'high',
    impact: 'high'
  },
  {
    strategy: 'Conversational Content Creation',
    description: 'Create FAQ-style, question-answering content formats',
    priority: 'medium',
    effort: 'medium',
    impact: 'high'
  },
  {
    strategy: 'Real-time Monitoring Setup',
    description: 'Track brand mentions and sentiment across AI platforms',
    priority: 'medium',
    effort: 'high',
    impact: 'medium'
  }
];