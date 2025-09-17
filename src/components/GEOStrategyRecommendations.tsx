'use client';

import React, { useState } from 'react';
import { CheckCircle, Clock, AlertTriangle, TrendingUp, Lightbulb, Target, Zap, FileText, Globe, Search, Brain, Users } from 'lucide-react';
import { geoStrategies } from '../data/competitors';

interface Strategy {
  strategy: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  effort: 'high' | 'medium' | 'low';
  impact: 'high' | 'medium' | 'low';
}

const priorityColors = {
  high: 'bg-red-100 text-red-800 border-red-200',
  medium: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  low: 'bg-green-100 text-green-800 border-green-200'
};

const effortColors = {
  high: 'bg-purple-100 text-purple-800',
  medium: 'bg-blue-100 text-blue-800',
  low: 'bg-gray-100 text-gray-800'
};

const impactColors = {
  high: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-red-100 text-red-800'
};

export default function GEOStrategyRecommendations() {
  const [selectedPriority, setSelectedPriority] = useState<string>('all');
  
  const filteredStrategies = selectedPriority === 'all' 
    ? geoStrategies 
    : geoStrategies.filter(s => s.priority === selectedPriority);

  const implementationSteps = [
    {
      phase: 'Phase 1: Foundation (Weeks 1-2)',
      items: [
        'Implement llms.txt file with structured content',
        'Add schema markup to key pages',
        'Audit existing content for AI readability',
        'Set up tracking for brand mentions across AI platforms'
      ]
    },
    {
      phase: 'Phase 2: Optimization (Weeks 3-6)',
      items: [
        'Create FAQ-style content for common queries',
        'Optimize content structure with clear headings',
        'Implement citation gap analysis',
        'Launch multi-platform content strategy'
      ]
    },
    {
      phase: 'Phase 3: Scale (Weeks 7-12)',
      items: [
        'Deploy real-time monitoring across all AI platforms',
        'Implement automated GEO recommendations',
        'Launch competitive intelligence dashboard',
        'Optimize for conversational search queries'
      ]
    }
  ];

  const geoTactics = [
    {
      title: 'Structured Data Implementation',
      icon: <FileText className="w-5 h-5" />,
      description: 'Implement schema markup and create llms.txt files to help AI models understand your content structure.',
      checklist: [
        'Create comprehensive llms.txt file',
        'Add JSON-LD schema markup to key pages',
        'Implement FAQ schema for Q&A content',
        'Add Product/Service schema where applicable'
      ]
    },
    {
      title: 'Content Optimization for AI',
      icon: <Brain className="w-5 h-5" />,
      description: 'Restructure content to be easily digestible by AI models while maintaining user experience.',
      checklist: [
        'Use descriptive headings that answer specific questions',
        'Create bullet-pointed summaries',
        'Add context-rich alt text for images',
        'Structure content in clear, logical hierarchies'
      ]
    },
    {
      title: 'Multi-Platform Presence',
      icon: <Globe className="w-5 h-5" />,
      description: 'Ensure consistent brand presence across all major AI search platforms.',
      checklist: [
        'Optimize for ChatGPT search mode',
        'Create Perplexity-friendly content formats',
        'Ensure Gemini can access and cite your content',
        'Test content visibility across Claude and other LLMs'
      ]
    },
    {
      title: 'Citation Strategy',
      icon: <Target className="w-5 h-5" />,
      description: 'Develop strategies to increase the likelihood of being cited by AI models.',
      checklist: [
        'Identify citation gaps where competitors appear but you don\'t',
        'Create authoritative, fact-based content',
        'Build relationships with frequently cited sources',
        'Monitor and respond to AI-generated mentions'
      ]
    }
  ];

  return (
    <div className="max-w-7xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-indigo-100 min-h-screen">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <Lightbulb className="w-10 h-10 text-indigo-600" />
          <h1 className="text-4xl font-bold text-gray-900">GEO Strategy Recommendations</h1>
        </div>
        <p className="text-xl text-gray-700">
          Data-driven strategies to dominate AI search engines and capture the next generation of search traffic
        </p>
      </div>

      {/* Key Opportunities */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-8 h-8 text-green-600" />
            <h3 className="text-lg font-bold text-gray-900">Market Opportunity</h3>
          </div>
          <p className="text-3xl font-bold text-green-600 mb-2">450%</p>
          <p className="text-sm text-gray-600">Reddit citation growth in AI overviews (3 months)</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-8 h-8 text-blue-600" />
            <h3 className="text-lg font-bold text-gray-900">Target Audience</h3>
          </div>
          <p className="text-3xl font-bold text-blue-600 mb-2">35%</p>
          <p className="text-sm text-gray-600">Gen Z using AI as primary research tool</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
          <div className="flex items-center gap-3 mb-4">
            <Search className="w-8 h-8 text-purple-600" />
            <h3 className="text-lg font-bold text-gray-900">Search Evolution</h3>
          </div>
          <p className="text-3xl font-bold text-purple-600 mb-2">2027</p>
          <p className="text-sm text-gray-600">LLM traffic to overtake Google search</p>
        </div>
      </div>

      {/* Strategy Filter */}
      <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 mb-8">
        <div className="flex flex-wrap gap-3 items-center">
          <span className="text-lg font-semibold text-gray-900">Filter by Priority:</span>
          {['all', 'high', 'medium', 'low'].map(priority => (
            <button
              key={priority}
              onClick={() => setSelectedPriority(priority)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedPriority === priority
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {priority === 'all' ? 'All Priorities' : `${priority.charAt(0).toUpperCase() + priority.slice(1)} Priority`}
            </button>
          ))}
        </div>
      </div>

      {/* Strategy Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {filteredStrategies.map((strategy, idx) => (
          <div key={idx} className="bg-white rounded-lg p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">{strategy.strategy}</h3>
              <div className="flex gap-2">
                <span className={`px-2 py-1 rounded text-xs font-medium border ${priorityColors[strategy.priority as keyof typeof priorityColors]}`}>
                  {strategy.priority.toUpperCase()} PRIORITY
                </span>
              </div>
            </div>

            <p className="text-gray-700 mb-4">{strategy.description}</p>

            <div className="flex gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Effort:</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${effortColors[strategy.effort as keyof typeof effortColors]}`}>
                  {strategy.effort.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-gray-500" />
                <span className="text-sm text-gray-600">Impact:</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${impactColors[strategy.impact as keyof typeof impactColors]}`}>
                  {strategy.impact.toUpperCase()}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Implementation Tactics */}
      <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 mb-8">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Target className="w-6 h-6 text-indigo-600" />
          Tactical Implementation Guide
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {geoTactics.map((tactic, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                  {tactic.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{tactic.title}</h3>
              </div>
              
              <p className="text-gray-700 mb-4">{tactic.description}</p>
              
              <div className="space-y-2">
                {tactic.checklist.map((item, itemIdx) => (
                  <div key={itemIdx} className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Implementation Timeline */}
      <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Clock className="w-6 h-6 text-indigo-600" />
          12-Week Implementation Timeline
        </h2>
        
        <div className="space-y-8">
          {implementationSteps.map((phase, idx) => (
            <div key={idx} className="relative">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">{phase.phase}</h3>
              </div>
              
              <div className="ml-14 space-y-2">
                {phase.items.map((item, itemIdx) => (
                  <div key={itemIdx} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                    <AlertTriangle className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              
              {idx < implementationSteps.length - 1 && (
                <div className="absolute left-5 top-12 w-0.5 h-16 bg-gray-300"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}