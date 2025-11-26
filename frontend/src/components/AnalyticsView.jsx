import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { TrendingUp, Activity, MapPin, AlertTriangle } from 'lucide-react';
import { Card } from './ui/card';
import useAnalysisStore from '../store/analysisStore';
import { formatNumber, formatPercentage } from '../lib/utils';

const AnalyticsView = () => {
  const { analysisData } = useAnalysisStore();

  if (!analysisData) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>No analysis data available</p>
      </div>
    );
  }

  const kpiData = [
    {
      icon: TrendingUp,
      label: 'Change Detected',
      value: formatPercentage(analysisData.stats.change_percentage),
      color: 'purple',
    },
    {
      icon: Activity,
      label: 'Total Pixels',
      value: formatNumber(analysisData.stats.total_pixels),
      color: 'cyan',
    },
    {
      icon: MapPin,
      label: 'Changed Area',
      value: formatNumber(analysisData.stats.changed_pixels),
      color: 'yellow',
    },
    {
      icon: AlertTriangle,
      label: 'Impact Score',
      value: analysisData.stats.change_percentage > 10 ? 'High' : analysisData.stats.change_percentage > 5 ? 'Medium' : 'Low',
      color: analysisData.stats.change_percentage > 10 ? 'red' : analysisData.stats.change_percentage > 5 ? 'yellow' : 'green',
    },
  ];

  const changeData = [
    { name: 'Unchanged', value: analysisData.stats.unchanged_pixels, color: '#4ade80' },
    { name: 'Changed', value: analysisData.stats.changed_pixels, color: '#a855f7' },
  ];

  const ndviComparison = [
    {
      metric: 'Mean NDVI',
      before: analysisData.ndvi?.before?.stats?.mean || 0,
      after: analysisData.ndvi?.after?.stats?.mean || 0,
    },
    {
      metric: 'Max NDVI',
      before: analysisData.ndvi?.before?.stats?.max || 0,
      after: analysisData.ndvi?.after?.stats?.max || 0,
    },
    {
      metric: 'Min NDVI',
      before: analysisData.ndvi?.before?.stats?.min || 0,
      after: analysisData.ndvi?.after?.stats?.min || 0,
    },
  ];

  return (
    <div className="h-full overflow-y-auto p-6 space-y-6" data-testid="analytics-view">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <Card key={idx} className="glass-card p-4" data-testid={`kpi-card-${idx}`}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{kpi.label}</p>
                  <p className={`text-2xl font-bold text-${kpi.color}-400`}>
                    {kpi.value}
                  </p>
                </div>
                <Icon className={`w-8 h-8 text-${kpi.color}-400 opacity-50`} />
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Change Distribution Pie Chart */}
        <Card className="glass-card p-6" data-testid="change-distribution-chart">
          <h3 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Change Distribution
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={changeData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => `${entry.name}: ${formatPercentage((entry.value / analysisData.stats.total_pixels) * 100)}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {changeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>

        {/* NDVI Comparison Bar Chart */}
        <Card className="glass-card p-6" data-testid="ndvi-comparison-chart">
          <h3 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            NDVI Comparison
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ndviComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(168, 85, 247, 0.1)" />
              <XAxis dataKey="metric" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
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
              <Bar dataKey="before" fill="#00eaff" name="Before" />
              <Bar dataKey="after" fill="#a855f7" name="After" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Analysis Details */}
      <Card className="glass-card p-6" data-testid="analysis-details">
        <h3 className="text-lg font-semibold text-white mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          Analysis Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <p className="text-sm text-gray-400">Date Range</p>
            <p className="text-white font-medium">
              {analysisData.dates.before} to {analysisData.dates.after}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Detection Model</p>
            <p className="text-white font-medium">
              {analysisData.meta.model.name}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Sentinel Hub</p>
            <p className="text-white font-medium">
              {analysisData.meta.sentinel.used ? `Active (${analysisData.meta.sentinel.resolution_m}m)` : 'Fallback'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Confidence</p>
            <p className="text-white font-medium">
              {analysisData.meta.fallback ? 'Demo' : 'High'}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400">Polygons Detected</p>
            <p className="text-white font-medium">
              {analysisData.polygons?.features?.length || 0}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-400">NDVI Change</p>
            <p className="text-white font-medium">
              {((analysisData.ndvi?.after?.stats?.mean || 0) - (analysisData.ndvi?.before?.stats?.mean || 0)).toFixed(3)}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default AnalyticsView;
