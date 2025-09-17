'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle, Brain, TrendingUp, Target, Search, Zap } from 'lucide-react';
import SchemaMarkup from './SchemaMarkup';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  icon: React.ReactNode;
  keyPoints?: string[];
}

export default function GEOFAQSection() {
  const [openItems, setOpenItems] = useState<string[]>(['what-is-geo']);

  const toggleItem = (id: string) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const faqData: FAQItem[] = [
    {
      id: 'what-is-geo',
      question: 'What is Generative Engine Optimization (GEO)?',
      answer: 'GEO is the practice of optimizing content and website structure for AI-driven generative models to ensure your brand\'s message is accurately represented in AI-generated responses. Unlike traditional SEO which targets keyword rankings on search engine results pages (SERPs), GEO aims to influence how AI models like ChatGPT, Perplexity, and Gemini retrieve, summarize, and present information when responding to user queries.',
      category: 'Fundamentals',
      icon: <Brain className="w-5 h-5" />,
      keyPoints: [
        'Traditional search was built on links; GEO is built on language',
        'Focuses on AI model understanding rather than search engine rankings', 
        'Optimizes for conversational queries and direct answers',
        'Requires structured, easily parseable content formats'
      ]
    },
    {
      id: 'market-opportunity',
      question: 'How big is the AI search market opportunity?',
      answer: 'The AI search market represents a massive disruption of the traditional $80+ billion SEO market. With 4.5 billion monthly users across AI platforms and 35% of Gen Z using AI tools as their first research stop compared to 19% of millennials, the shift is accelerating rapidly. Industry predictions indicate that LLM traffic will overtake Google search by the end of 2027.',
      category: 'Market Intelligence',
      icon: <TrendingUp className="w-5 h-5" />,
      keyPoints: [
        '$80+ billion traditional SEO market being disrupted',
        '4.5B+ monthly users across AI search platforms',
        '35% Gen Z vs 19% millennials prefer AI-first research',
        'LLM traffic predicted to overtake Google by 2027'
      ]
    },
    {
      id: 'ai-platforms',
      question: 'What are the key AI search platforms to optimize for?',
      answer: 'The major AI search platforms include ChatGPT with 3.8 billion monthly visits (powered by GPT-4), Google Gemini with 268 million visits, Perplexity AI with 100 million visits, Claude with 77 million visits, Microsoft Copilot with 67 million visits, and DeepSeek with 277 million visits in the Chinese market. Each platform has unique algorithms and optimization requirements for maximum visibility.',
      category: 'Platform Strategy',
      icon: <Search className="w-5 h-5" />,
      keyPoints: [
        'ChatGPT: 3.8B monthly visits - Conversational optimization',
        'Google Gemini: 268M visits - Multimodal content integration',
        'Perplexity: 100M visits - Citation and authority focus',
        'Claude: 77M visits - Context-rich, factual content',
        'Microsoft Copilot: 67M visits - Professional/enterprise queries',
        'DeepSeek: 277M visits - Reasoning-based optimization'
      ]
    },
    {
      id: 'citation-gap-analysis', 
      question: 'What is citation gap analysis in GEO?',
      answer: 'Citation gap analysis identifies content opportunities where AI platforms cite web pages that mention your competitors but not you. This is considered the highest-leverage GEO strategy because getting mentioned in those articles means you\'ll appear in all related AI responses. It\'s about finding the content gaps where competitors have visibility but your brand doesn\'t.',
      category: 'Strategy',
      icon: <Target className="w-5 h-5" />,
      keyPoints: [
        'Identifies pages that cite competitors but not your brand',
        'Highest-leverage strategy for quick visibility gains',
        'Focuses on authority sites that AI models frequently reference',
        'Creates compound visibility across multiple AI responses'
      ]
    },
    {
      id: 'structured-data-implementation',
      question: 'How do I implement structured data for AI optimization?',
      answer: 'Key structured data implementations include: 1) Creating llms.txt files with pre-structured, clean content that AI models can easily parse, 2) Adding comprehensive JSON-LD schema markup for products, services, and FAQs, 3) Using descriptive headings that directly answer specific questions, and 4) Implementing clear content hierarchies with bullet points, summaries, and logical organization.',
      category: 'Technical Implementation',
      icon: <Zap className="w-5 h-5" />,
      keyPoints: [
        'llms.txt files for pre-structured AI content delivery',
        'JSON-LD schema markup for products, services, FAQs',
        'Descriptive headings that answer specific questions',
        'Clear hierarchies with summaries and bullet points',
        'Schema markup acts as "fact-checked cheat sheet" for AI'
      ]
    },
    {
      id: 'content-optimization',
      question: 'How should I structure content for AI readability?',
      answer: 'AI-optimized content should use well-organized writing with clear headings, descriptive subheadings that pose questions, bullet-point summaries at article tops, and structured formats like tables and lists. Think of AI as doing a fuzzy database query on your content - well-labeled sections yield more accurate results. Content should be skimmable, with key information easily extractable.',
      category: 'Content Strategy',
      icon: <HelpCircle className="w-5 h-5" />,
      keyPoints: [
        'Use descriptive headings that pose and answer questions',
        'Include bullet-point summaries for quick AI extraction',
        'Structure content with clear hierarchies and sections',
        'Make content "skimmable" with key information highlighted',
        'Think database-style: well-labeled fields = accurate AI results'
      ]
    }
  ];

  const categories = Array.from(new Set(faqData.map(item => item.category)));

  return (
    <div className="bg-gradient-to-br from-slate-50 to-blue-50 py-16">
      <SchemaMarkup type="faq" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <HelpCircle className="w-10 h-10 text-blue-600" />
            <h2 className="text-4xl font-bold text-gray-900">
              Frequently Asked Questions About GEO
            </h2>
          </div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to the most common questions about Generative Engine Optimization 
            and how to dominate AI search platforms like ChatGPT, Perplexity, and Gemini.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map(category => {
            const itemsInCategory = faqData.filter(item => item.category === category);
            const openInCategory = itemsInCategory.some(item => openItems.includes(item.id));
            return (
              <span
                key={category}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  openInCategory 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {category}
              </span>
            );
          })}
        </div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg shadow-md border border-gray-100 overflow-hidden"
            >
              <button
                onClick={() => toggleItem(item.id)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {item.question}
                    </h3>
                    <span className="text-sm text-gray-500">{item.category}</span>
                  </div>
                </div>
                <div className="flex-shrink-0">
                  {openItems.includes(item.id) ? (
                    <ChevronUp className="w-5 h-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-500" />
                  )}
                </div>
              </button>

              {openItems.includes(item.id) && (
                <div className="px-6 pb-6 pt-2 border-t border-gray-100">
                  <p className="text-gray-700 mb-4 leading-relaxed">
                    {item.answer}
                  </p>
                  
                  {item.keyPoints && (
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h4 className="text-sm font-semibold text-blue-900 mb-3">
                        Key Points:
                      </h4>
                      <ul className="space-y-2">
                        {item.keyPoints.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-blue-800">
                            <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-12 text-center bg-white rounded-lg p-8 shadow-md border border-gray-100">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Ready to Dominate AI Search?
          </h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Use our comprehensive platform to analyze competitors, implement GEO strategies, 
            and capture the massive shift from traditional search to AI-powered discovery.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Start Competitor Analysis
            </button>
            <button className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:border-gray-400 hover:bg-gray-50 transition-colors">
              View GEO Strategies
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}