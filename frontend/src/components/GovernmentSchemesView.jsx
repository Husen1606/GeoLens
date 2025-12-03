import React, { useState, useEffect } from 'react';
import { Building2, Loader2, AlertCircle, ExternalLink, CheckCircle2, Info } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import useAnalysisStore from '../store/analysisStore';
import ReactMarkdown from 'react-markdown';

const GovernmentSchemesView = () => {
  const { analysisData } = useAnalysisStore();
  const [schemes, setSchemes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (analysisData) {
      fetchGovernmentSchemes();
    }
  }, [analysisData]);

  const fetchGovernmentSchemes = async () => {
    if (!analysisData) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_BACKEND_URL}/api/v1/government-schemes`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            location_data: {
              display_name: analysisData.location.display_name,
              lat: analysisData.location.lat,
              lon: analysisData.location.lon,
            },
            analysis_data: {
              change_percentage: analysisData.stats.change_percentage,
              ndvi_before: analysisData.ndvi?.before?.stats?.mean || 0,
              ndvi_after: analysisData.ndvi?.after?.stats?.mean || 0,
            },
          }),
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch government schemes');
      }

      const data = await response.json();
      setSchemes(data);
    } catch (err) {
      console.error('Error fetching government schemes:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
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
          <p className="text-white text-lg">Generating schemes information...</p>
          <p className="text-gray-400 text-sm mt-2">Using AI to find relevant programs</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full">
        <Card className="glass-card p-6 max-w-md">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
          <p className="text-white text-center mb-4">Failed to load government schemes</p>
          <p className="text-gray-400 text-sm text-center mb-4">{error}</p>
          <Button
            onClick={fetchGovernmentSchemes}
            className="w-full bg-gradient-to-r from-purple-600 to-cyan-500"
          >
            Try Again
          </Button>
        </Card>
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
          <Button
            size="sm"
            variant="outline"
            onClick={fetchGovernmentSchemes}
            className="border-purple-500/30 text-purple-400 hover:bg-purple-600/20"
          >
            Refresh
          </Button>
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
        <div className="glass-card rounded-xl p-6">
          <div className="prose prose-invert max-w-none">
            <div className="markdown-content text-gray-200">
              <ReactMarkdown
                components={{
                  h1: ({node, ...props}) => <h1 className="text-2xl font-bold text-white mb-4 mt-6" {...props} />,
                  h2: ({node, ...props}) => <h2 className="text-xl font-semibold text-purple-300 mb-3 mt-5" {...props} />,
                  h3: ({node, ...props}) => <h3 className="text-lg font-semibold text-cyan-300 mb-2 mt-4" {...props} />,
                  p: ({node, ...props}) => <p className="text-gray-300 mb-3 leading-relaxed" {...props} />,
                  ul: ({node, ...props}) => <ul className="list-disc list-inside space-y-2 mb-4 ml-4" {...props} />,
                  ol: ({node, ...props}) => <ol className="list-decimal list-inside space-y-2 mb-4 ml-4" {...props} />,
                  li: ({node, ...props}) => <li className="text-gray-300" {...props} />,
                  strong: ({node, ...props}) => <strong className="text-white font-semibold" {...props} />,
                  a: ({node, ...props}) => (
                    <a
                      className="text-cyan-400 hover:text-cyan-300 underline inline-flex items-center gap-1"
                      target="_blank"
                      rel="noopener noreferrer"
                      {...props}
                    >
                      {props.children}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ),
                }}
              >
                {schemes.content}
              </ReactMarkdown>
            </div>
          </div>

          {/* Footer Info */}
          <div className="mt-6 pt-6 border-t border-purple-500/20">
            <div className="flex items-start gap-3 text-sm text-gray-400">
              <Info className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="mb-2">
                  <strong className="text-white">Note:</strong> This information is AI-generated based on detected changes and location data. 
                  Please verify eligibility and details on official government websites.
                </p>
                <p className="text-xs">
                  Generated for: <span className="text-cyan-400">{schemes.location}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {schemes && !schemes.success && (
        <Card className="glass-card p-6">
          <AlertCircle className="w-8 h-8 text-yellow-400 mb-3" />
          <p className="text-white font-semibold mb-2">Unable to Generate Schemes</p>
          <p className="text-gray-400 text-sm">{schemes.content}</p>
        </Card>
      )}
    </div>
  );
};

export default GovernmentSchemesView;
