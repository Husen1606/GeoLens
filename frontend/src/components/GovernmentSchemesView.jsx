import React, { useState, useEffect } from 'react';
import { Building2, Loader2, AlertCircle, ExternalLink, CheckCircle2, Info, Sprout, Factory, TreePine, Home } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import useAnalysisStore from '../store/analysisStore';

const GovernmentSchemesView = () => {
  const { analysisData } = useAnalysisStore();
  const [schemes, setSchemes] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (analysisData) {
      generateStaticSchemes();
    }
  }, [analysisData]);

  const generateStaticSchemes = () => {
    if (!analysisData) return;

    setLoading(true);
    // Simulate brief loading
    setTimeout(() => {
      const changePercent = analysisData.stats.change_percentage;
      const ndviChange = (analysisData.ndvi?.after?.stats?.mean || 0) - (analysisData.ndvi?.before?.stats?.mean || 0);
      const location = analysisData.location.display_name;
      
      // Determine relevant schemes based on change type
      let relevantSchemes = [];
      
      if (changePercent > 5) {
        relevantSchemes.push({
          title: "🌳 Afforestation & Reforestation Programs",
          description: "Government initiatives to increase forest cover and restore degraded land",
          benefits: ["Financial assistance for tree plantation", "Subsidies for native species", "Technical support and training"],
          applicability: "High"
        });
        
        relevantSchemes.push({
          title: "🏗️ Urban Development Schemes",
          description: "Programs for planned urban expansion and infrastructure development",
          benefits: ["Smart city initiatives", "Housing development support", "Infrastructure grants"],
          applicability: "Medium"
        });
      }
      
      if (ndviChange < 0) {
        relevantSchemes.push({
          title: "🌾 Soil Conservation Programs",
          description: "Schemes to prevent soil erosion and restore soil health",
          benefits: ["Watershed development", "Soil testing facilities", "Conservation subsidies"],
          applicability: "High"
        });
        
        relevantSchemes.push({
          title: "💧 Water Conservation Initiatives",
          description: "Programs for rainwater harvesting and water resource management",
          benefits: ["Rainwater harvesting subsidies", "Pond rejuvenation", "Drip irrigation support"],
          applicability: "Medium"
        });
      } else if (ndviChange > 0.05) {
        relevantSchemes.push({
          title: "🌱 Sustainable Agriculture Support",
          description: "Schemes promoting organic farming and sustainable practices",
          benefits: ["Organic certification support", "Market linkage", "Premium pricing assistance"],
          applicability: "High"
        });
      }
      
      // Always include these general schemes
      relevantSchemes.push({
        title: "🛰️ Remote Sensing & GIS Services",
        description: "Government support for satellite data and geospatial analysis",
        benefits: ["Free satellite imagery access", "GIS training programs", "Agricultural advisory"],
        applicability: "Medium"
      });

      setSchemes({
        success: true,
        schemes: relevantSchemes,
        location: location
      });
      setLoading(false);
    }, 800);
  };

  if (!analysisData) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <div className="text-center">
          <Building2 className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No analysis data available</p>
          <p className="text-sm text-gray-600 mt-2">Run an analysis to see relevant government schemes</p>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-purple-400 mx-auto mb-3" />
          <p className="text-white text-lg">Loading schemes information...</p>
          <p className="text-gray-400 text-sm mt-2">Finding relevant programs</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6" data-testid="schemes-view">
      {/* Header */}
      <div className="glass-card rounded-xl p-6">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="w-8 h-8 text-purple-400" />
              <h2 className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Government Schemes & Programs
              </h2>
            </div>
            <p className="text-gray-400">
              Relevant programs for {analysisData.location.display_name}
            </p>
          </div>
        </div>

        {/* Analysis Context */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/5 p-4 rounded-lg">
            <div className="text-xs text-gray-400 mb-1">Land Change Detected</div>
            <div className="text-2xl font-bold text-purple-400">
              {analysisData.stats.change_percentage.toFixed(1)}%
            </div>
          </div>
          <div className="bg-white/5 p-4 rounded-lg">
            <div className="text-xs text-gray-400 mb-1">Vegetation Trend</div>
            <div className="text-2xl font-bold text-green-400">
              {((analysisData.ndvi?.after?.stats?.mean || 0) - (analysisData.ndvi?.before?.stats?.mean || 0) > 0 ? '+' : '')}
              {(((analysisData.ndvi?.after?.stats?.mean || 0) - (analysisData.ndvi?.before?.stats?.mean || 0)) * 100).toFixed(1)}%
            </div>
          </div>
          <div className="bg-white/5 p-4 rounded-lg">
            <div className="text-xs text-gray-400 mb-1">Analysis Period</div>
            <div className="text-sm font-semibold text-cyan-400">
              {analysisData.dates.before} → {analysisData.dates.after}
            </div>
          </div>
        </div>
      </div>

      {/* Schemes Content */}
      {schemes && schemes.success && (
        <div className="space-y-4">
          {schemes.schemes.map((scheme, idx) => (
            <Card key={idx} className="glass-card p-5">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-white">{scheme.title}</h3>
                <span className={`text-xs px-2 py-1 rounded ${
                  scheme.applicability === 'High' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
                }`}>
                  {scheme.applicability} Relevance
                </span>
              </div>
              
              <p className="text-gray-300 text-sm mb-4">{scheme.description}</p>
              
              <div className="space-y-2">
                <div className="text-sm font-semibold text-purple-300">Key Benefits:</div>
                <ul className="space-y-1">
                  {scheme.benefits.map((benefit, bidx) => (
                    <li key={bidx} className="text-sm text-gray-400 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          ))}

          {/* Footer Info */}
          <div className="glass-card rounded-xl p-5">
            <div className="flex items-start gap-3 text-sm text-gray-400">
              <Info className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="mb-2">
                  <strong className="text-white">Note:</strong> These are general government schemes relevant to the detected land changes. 
                  Please verify specific eligibility criteria and application processes on official government portals.
                </p>
                <p className="text-xs">
                  Location: <span className="text-cyan-400">{schemes.location}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GovernmentSchemesView;
