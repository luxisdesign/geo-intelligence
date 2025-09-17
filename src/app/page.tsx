'use client';

import React, { useState } from 'react';
import { BarChart3, Target, TrendingUp, Users, Menu } from 'lucide-react';
import CompetitorDashboard from '../components/CompetitorDashboard';
import GEOStrategyRecommendations from '../components/GEOStrategyRecommendations';
import GEOFAQSection from '../components/GEOFAQSection';
import GEOBlogContent from '../components/GEOBlogContent';
import SchemaMarkup from '../components/SchemaMarkup';

export default function Home() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'dashboard', label: 'Competitor Analysis', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'strategy', label: 'GEO Strategy', icon: <Target className="w-5 h-5" /> },
    { id: 'faq', label: 'AI Search FAQ', icon: <Users className="w-5 h-5" /> },
    { id: 'blog', label: 'GEO Guide', icon: <TrendingUp className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <SchemaMarkup type="organization" />
      <SchemaMarkup type="software" />
      <SchemaMarkup type="article" />
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0 flex items-center gap-3">
                <TrendingUp className="w-8 h-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900">GEO Intelligence</span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-600 hover:text-gray-900 hover:bg-gray-100 p-2 rounded-md"
              >
                <Menu className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center gap-2 w-full px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              Dominate the AI Search Era
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-4xl mx-auto">
              Comprehensive market intelligence and strategic recommendations for Generative Engine Optimization (GEO) 
              in the rapidly evolving AI search landscape
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">4.5B+</div>
                <div className="text-blue-100 mt-2">Monthly AI Search Users</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">35%</div>
                <div className="text-blue-100 mt-2">Gen Z Using AI First</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">$80B+</div>
                <div className="text-blue-100 mt-2">Market Being Disrupted</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <main>
        {activeTab === 'dashboard' && <CompetitorDashboard />}
        {activeTab === 'strategy' && <GEOStrategyRecommendations />}
        {activeTab === 'faq' && <GEOFAQSection />}
        {activeTab === 'blog' && <GEOBlogContent />}
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-6 h-6 text-blue-400" />
                <span className="text-xl font-bold">GEO Intelligence</span>
              </div>
              <p className="text-gray-300">
                Your strategic advantage in the AI-powered search revolution. 
                Stay ahead with data-driven insights and actionable recommendations.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Key Insights</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• LLM traffic overtaking Google by 2027</li>
                <li>• Reddit citations up 450% in 3 months</li>
                <li>• 35% Gen Z prefers AI search</li>
                <li>• $80B+ SEO market disruption</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-lg font-semibold mb-4">Strategic Focus</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Citation gap analysis</li>
                <li>• Multi-platform optimization</li>
                <li>• Structured data implementation</li>
                <li>• Real-time monitoring</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 GEO Intelligence Platform. Built for the AI search era.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}