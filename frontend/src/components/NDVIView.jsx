import React from 'react';
import { Leaf, TrendingDown, TrendingUp } from 'lucide-react';
import { Card } from './ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import useAnalysisStore from '../store/analysisStore';

const NDVIView = () => {
  const { analysisData } = useAnalysisStore();

  if (!analysisData || !analysisData.ndvi) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>No NDVI data available</p>
      </div>
    );
  }

  const ndviBefore = analysisData.ndvi.before;
  const ndviAfter = analysisData.ndvi.after;
  const ndviChange = (ndviAfter.stats.mean - ndviBefore.stats.mean).toFixed(3);
  const isIncreasing = parseFloat(ndviChange) > 0;

  const comparisonData = [
    { name: 'Before', mean: ndviBefore.stats.mean, min: ndviBefore.stats.min, max: ndviBefore.stats.max },
    { name: 'After', mean: ndviAfter.stats.mean, min: ndviAfter.stats.min, max: ndviAfter.stats.max },
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6" data-testid="ndvi-view">
      {/* NDVI Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="glass-card p-6" data-testid="ndvi-before-card">
          <div className="flex items-center gap-3 mb-3">
            <Leaf className="w-6 h-6 text-cyan-400" />
            <h3 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Before
            </h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Mean NDVI</span>
              <span className="text-cyan-400 font-semibold">{ndviBefore.stats.mean.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Range</span>
              <span className="text-gray-300 text-sm">
                {ndviBefore.stats.min.toFixed(2)} - {ndviBefore.stats.max.toFixed(2)}
              </span>
            </div>
          </div>
        </Card>

        <Card className="glass-card p-6" data-testid="ndvi-after-card">
          <div className="flex items-center gap-3 mb-3">
            <Leaf className="w-6 h-6 text-purple-400" />
            <h3 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              After
            </h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Mean NDVI</span>
              <span className="text-purple-400 font-semibold">{ndviAfter.stats.mean.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Range</span>
              <span className="text-gray-300 text-sm">
                {ndviAfter.stats.min.toFixed(2)} - {ndviAfter.stats.max.toFixed(2)}
              </span>
            </div>
          </div>
        </Card>

        <Card className={`glass-card p-6 ${isIncreasing ? 'border-green-500/30' : 'border-red-500/30'}`} data-testid="ndvi-change-card">
          <div className="flex items-center gap-3 mb-3">
            {isIncreasing ? (
              <TrendingUp className="w-6 h-6 text-green-400" />
            ) : (
              <TrendingDown className="w-6 h-6 text-red-400" />
            )}
            <h3 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Change
            </h3>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Delta NDVI</span>
              <span className={`font-semibold ${isIncreasing ? 'text-green-400' : 'text-red-400'}`}>
                {isIncreasing ? '+' : ''}{ndviChange}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-400">Trend</span>
              <span className={`text-sm ${isIncreasing ? 'text-green-400' : 'text-red-400'}`}>
                {isIncreasing ? 'Vegetation ↑' : 'Vegetation ↓'}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* NDVI Images */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card className="glass-card p-4" data-testid="ndvi-before-image">
          <h4 className="text-sm font-semibold text-cyan-400 mb-2">Vegetation Health - Before</h4>
          <p className="text-xs text-gray-400 mb-3">{analysisData.dates.before}</p>
          <div className="aspect-square rounded-lg overflow-hidden bg-black/50 border border-cyan-500/30 relative">
            {ndviBefore?.image_base64 ? (
              <>
                <img src={ndviBefore.image_base64} alt="NDVI Before" className="w-full h-full object-contain" />
                <div className="absolute bottom-2 left-2 text-xs text-white bg-black/70 px-2 py-1 rounded">
                  Red = No vegetation | Green = Healthy
                </div>
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                <p>Processing...</p>
              </div>
            )}
          </div>
        </Card>

        <Card className="glass-card p-4" data-testid="ndvi-after-image">
          <h4 className="text-sm font-semibold text-purple-400 mb-2">Vegetation Health - After</h4>
          <p className="text-xs text-gray-400 mb-3">{analysisData.dates.after}</p>
          <div className="aspect-square rounded-lg overflow-hidden bg-black/50 border border-purple-500/30 relative">
            {ndviAfter?.image_base64 ? (
              <>
                <img src={ndviAfter.image_base64} alt="NDVI After" className="w-full h-full object-contain" />
                <div className="absolute bottom-2 left-2 text-xs text-white bg-black/70 px-2 py-1 rounded">
                  Red = No vegetation | Green = Healthy
                </div>
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                <p>Processing...</p>
              </div>
            )}
          </div>
        </Card>

        <Card className="glass-card p-4" data-testid="ndvi-difference-image">
          <h4 className="text-sm font-semibold text-yellow-400 mb-2">Change in Vegetation</h4>
          <p className="text-xs text-gray-400 mb-3">Difference between periods</p>
          <div className="aspect-square rounded-lg overflow-hidden bg-black/50 border border-yellow-500/30 relative">
            {analysisData.ndvi?.difference?.image_base64 ? (
              <>
                <img src={analysisData.ndvi.difference.image_base64} alt="NDVI Difference" className="w-full h-full object-contain" />
                <div className="absolute bottom-2 left-2 text-xs text-white bg-black/70 px-2 py-1 rounded">
                  Red = Loss | Green = Growth
                </div>
              </>
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500">
                <p>Processing...</p>
              </div>
            )}
          </div>
        </Card>
      </div>

      {/* NDVI Statistics Chart */}
      <Card className="glass-card p-6" data-testid="ndvi-stats-chart">
        <h3 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          NDVI Statistics Comparison
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(168, 85, 247, 0.1)" />
            <XAxis dataKey="name" stroke="#9ca3af" />
            <YAxis stroke="#9ca3af" domain={[-1, 1]} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(26, 26, 46, 0.95)',
                border: '1px solid rgba(168, 85, 247, 0.5)',
                borderRadius: '8px',
                color: '#fff',
                padding: '8px 12px',
                zIndex: 1000,
              }}
              labelStyle={{ color: '#a855f7' }}
              itemStyle={{ color: '#e5e7eb' }}
            />
            <Bar dataKey="mean" fill="#a855f7" name="Mean" />
            <Bar dataKey="min" fill="#ef4444" name="Min" />
            <Bar dataKey="max" fill="#4ade80" name="Max" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* NDVI Scale Reference */}
      <Card className="glass-card p-6" data-testid="ndvi-scale-reference">
        <h3 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          NDVI Scale Reference
        </h3>
        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-red-500" />
            <span className="text-gray-300">-1.0 to 0.0: Water, snow, bare soil</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-yellow-500" />
            <span className="text-gray-300">0.0 to 0.3: Sparse vegetation, rocks</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-green-400" />
            <span className="text-gray-300">0.3 to 0.6: Moderate vegetation</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-green-600" />
            <span className="text-gray-300">0.6 to 1.0: Dense vegetation, forests</span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default NDVIView;
