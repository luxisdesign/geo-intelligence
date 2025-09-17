'use client';

import Head from 'next/head';

interface SchemaMarkupProps {
  type?: 'organization' | 'software' | 'faq' | 'article';
}

export default function SchemaMarkup({ type = 'organization' }: SchemaMarkupProps) {
  const getSchema = () => {
    switch (type) {
      case 'organization':
        return {
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "GEO Marketing Intelligence Platform",
          "description": "Comprehensive analysis of Generative Engine Optimization competitors and market opportunities in the AI search era",
          "url": "https://geo-marketing-platform.com",
          "logo": "https://geo-marketing-platform.com/logo.png",
          "contactPoint": {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "availableLanguage": "English"
          },
          "sameAs": [
            "https://twitter.com/geo_intelligence",
            "https://linkedin.com/company/geo-intelligence"
          ],
          "service": {
            "@type": "Service",
            "name": "GEO Strategy Consultation",
            "description": "Strategic consultation for Generative Engine Optimization and AI search visibility"
          }
        };

      case 'software':
        return {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "GEO Marketing Intelligence Platform",
          "description": "AI-powered platform for analyzing Generative Engine Optimization competitors and market opportunities",
          "url": "https://geo-marketing-platform.com",
          "applicationCategory": "BusinessApplication",
          "operatingSystem": "Web Browser",
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          },
          "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.8",
            "ratingCount": "150"
          },
          "creator": {
            "@type": "Organization",
            "name": "GEO Intelligence"
          },
          "featureList": [
            "Real-time competitor analysis across 5+ GEO platforms",
            "AI search platform landscape with 4.5B+ users",
            "12-week strategic implementation timeline",
            "Citation gap analysis and recommendations",
            "Multi-platform optimization for ChatGPT, Perplexity, Gemini, Claude"
          ]
        };

      case 'faq':
        return {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What is Generative Engine Optimization (GEO)?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "GEO is the practice of optimizing content and website structure for AI-driven generative models to ensure your brand's message is accurately represented in AI-generated responses. Unlike traditional SEO which targets keyword rankings, GEO aims to influence how AI models retrieve, summarize and present information when responding to user queries."
              }
            },
            {
              "@type": "Question", 
              "name": "How big is the AI search market opportunity?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The AI search market represents a massive disruption of the traditional $80+ billion SEO market. With 4.5B+ monthly users across AI platforms and 35% of Gen Z using AI tools as their first research stop, LLM traffic is predicted to overtake Google search by end of 2027."
              }
            },
            {
              "@type": "Question",
              "name": "What are the key AI search platforms to optimize for?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The major AI search platforms include ChatGPT (3.8B monthly visits), Google Gemini (268M visits), Perplexity AI (100M visits), Claude (77M visits), Microsoft Copilot (67M visits), and DeepSeek (277M visits). Each platform has unique optimization requirements for maximum visibility."
              }
            },
            {
              "@type": "Question",
              "name": "What is citation gap analysis in GEO?",
              "acceptedAnswer": {
                "@type": "Answer", 
                "text": "Citation gap analysis identifies content opportunities where AI platforms cite web pages that mention your competitors but not you. This is considered the highest-leverage GEO strategy - getting mentioned in those articles means appearing in all related AI responses."
              }
            },
            {
              "@type": "Question",
              "name": "How do I implement structured data for AI optimization?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Key structured data implementations include: 1) Creating llms.txt files with pre-structured content for AI models, 2) Adding JSON-LD schema markup for products/services/FAQs, 3) Using descriptive headings that directly answer questions, 4) Implementing clear content hierarchies with bullet points and summaries."
              }
            }
          ]
        };

      case 'article':
        return {
          "@context": "https://schema.org",
          "@type": "Article",
          "headline": "GEO Marketing Intelligence: Dominating the AI Search Era",
          "description": "Comprehensive analysis and strategic recommendations for businesses transitioning from traditional SEO to Generative Engine Optimization in the AI search landscape",
          "image": "https://geo-marketing-platform.com/og-image.png",
          "author": {
            "@type": "Organization",
            "name": "GEO Intelligence Platform"
          },
          "publisher": {
            "@type": "Organization", 
            "name": "GEO Intelligence",
            "logo": {
              "@type": "ImageObject",
              "url": "https://geo-marketing-platform.com/logo.png"
            }
          },
          "datePublished": "2025-01-09",
          "dateModified": "2025-01-09",
          "articleSection": "AI Search Marketing",
          "keywords": "GEO, Generative Engine Optimization, AI search, ChatGPT, Perplexity, competitor analysis, marketing intelligence",
          "mainEntityOfPage": {
            "@type": "WebPage",
            "@id": "https://geo-marketing-platform.com/"
          }
        };

      default:
        return null;
    }
  };

  const schema = getSchema();

  if (!schema) return null;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}