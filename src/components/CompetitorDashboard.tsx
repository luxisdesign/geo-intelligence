'use client';

import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { Search, TrendingUp, Users, Zap, Brain, Globe, Target, Eye, AlertCircle, CheckCircle } from 'lucide-react';
import { competitors, aiPlatforms, marketInsights, geoStrategies } from '../data/competitors';

const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export default function CompetitorDashboard() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', ...Array.from(new Set(competitors.map(c => c.category)))];
  const filteredCompetitors = selectedCategory === 'all' 
    ? competitors 
    : competitors.filter(c => c.category === selectedCategory);

  const platformData = aiPlatforms.map(platform => ({
    name: platform.name,
    visits: parseFloat(platform.visits.replace(/[BM]/g, '')) * (platform.visits.includes('B') ? 1000 : 1),
    company: platform.company,
    model: platform.model
  }));

  const categoryData = categories.slice(1).map(category => ({
    category: category.replace(/GEO |AI |Platforms/g, '').slice(0, 15),
    count: competitors.filter(c => c.category === category).length,
    avgTrust: Math.round(competitors.filter(c => c.category === category)
      .reduce((acc, c) => acc + (c.trustScore || 7), 0) / 
      competitors.filter(c => c.category === category).length)
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <Brain className="w-10 h-10 text-blue-600" />
            <h1 className="text-4xl font-bold text-gray-900">GEO Marketing Intelligence Platform</h1>
          </div>
          <p className="text-xl text-gray-600">
            Comprehensive analysis of Generative Engine Optimization competitors and market opportunities
          </p>
        </div>

        {/* Key Metrics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total AI Search Users</p>
                <p className="text-3xl font-bold text-blue-600">4.5B+</p>
                <p className="text-sm text-green-600 flex items-center gap-1">
                  <TrendingUp className="w-4 h-4" />
                  20% MoM Growth
                </p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">GEO Market Size</p>
                <p className="text-3xl font-bold text-green-600">$80B+</p>
                <p className="text-sm text-orange-600 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  Disrupting SEO
                </p>
              </div>
              <Globe className="w-8 h-8 text-green-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Competitors</p>
                <p className="text-3xl font-bold text-purple-600">{competitors.length}</p>
                <p className="text-sm text-blue-600">Tracked Platforms</p>
              </div>
              <Target className="w-8 h-8 text-purple-600" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Gen Z AI Usage</p>
                <p className="text-3xl font-bold text-orange-600">35%</p>
                <p className="text-sm text-gray-600">vs 19% Millennials</p>
              </div>
              <Zap className="w-8 h-8 text-orange-600" />
            </div>
          </div>
        </div>

        {/* AI Platforms Overview */}
        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Eye className="w-6 h-6 text-blue-600" />
            AI Search Platform Landscape
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={platformData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value, name) => [`${value}M visits`, 'Monthly Visits']} />
                <Bar dataKey="visits" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 mb-8">
          <div className="flex flex-wrap gap-3 items-center mb-4">
            <Search className="w-5 h-5 text-gray-600" />
            <span className="text-lg font-semibold">Filter by Category:</span>
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category === 'all' ? 'All Categories' : category.replace(/GEO |AI |Platforms/g, '')}
              </button>
            ))}
          </div>
        </div>

        {/* Competitor Analysis Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
          {filteredCompetitors.map((competitor) => (
            <div key={competitor.id} className="bg-white rounded-lg p-6 shadow-md border border-gray-100 hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">{competitor.name}</h3>
                  <p className="text-sm text-gray-600">{competitor.category}</p>
                </div>
                {competitor.trustScore && (
                  <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm font-medium text-green-700">{competitor.trustScore}/10</span>
                  </div>
                )}
              </div>

              <p className="text-gray-700 mb-4">{competitor.focus}</p>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-2">Key Features:</h4>
                <ul className="space-y-1">
                  {competitor.keyFeatures.slice(0, 3).map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-4">
                <h4 className="text-sm font-semibold text-gray-800 mb-2">GEO Capabilities:</h4>
                <div className="flex flex-wrap gap-1">
                  {competitor.geoCapabilities.slice(0, 2).map((capability, idx) => (
                    <span key={idx} className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                      {capability}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100">
                <p className="text-sm font-medium text-gray-800">{competitor.marketPosition}</p>
                {competitor.pricing && (
                  <p className="text-sm text-gray-600 mt-1">Pricing: {competitor.pricing}</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Category Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
            <h3 className="text-xl font-bold mb-4">Competitor Categories</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ category, count }) => `${category}: ${count}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100">
            <h3 className="text-xl font-bold mb-4">Market Insights</h3>
            <div className="space-y-4">
              {marketInsights.map((insight, idx) => (
                <div key={idx} className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-gray-800">{insight.category}</span>
                    <span className={`text-xs px-2 py-1 rounded ${
                      insight.trend === 'growing' ? 'bg-green-100 text-green-800' :
                      insight.trend === 'stable' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {insight.trend}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{insight.insight}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}