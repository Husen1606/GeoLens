import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingUp, Activity, MapPin, AlertTriangle, Calendar, Layers } from 'lucide-react';
import { Card } from './ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs';
import useAnalysisStore from '../store/analysisStore';
import { formatNumber, formatPercentage } from '../lib/utils';

const AnalyticsView = () => {
  const { analysisData } = useAnalysisStore();
  const [activeTab, setActiveTab] = useState('overview');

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
      label: 'Total Area',
      value: formatNumber(analysisData.stats.total_pixels) + ' px',
      color: 'cyan',
    },
    {
      icon: MapPin,
      label: 'Changed Area',
      value: formatNumber(analysisData.stats.changed_pixels) + ' px',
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
      metric: 'Mean',
      before: analysisData.ndvi?.before?.stats?.mean || 0,
      after: analysisData.ndvi?.after?.stats?.mean || 0,
    },
    {
      metric: 'Max',
      before: analysisData.ndvi?.before?.stats?.max || 0,
      after: analysisData.ndvi?.after?.stats?.max || 0,
    },
    {
      metric: 'Min',
      before: analysisData.ndvi?.before?.stats?.min || 0,
      after: analysisData.ndvi?.after?.stats?.min || 0,
    },
  ];

  // Temporal data
  const temporalData = [
    { date: analysisData.dates.before, ndvi: analysisData.ndvi?.before?.stats?.mean || 0, change: 0 },
    { date: analysisData.dates.after, ndvi: analysisData.ndvi?.after?.stats?.mean || 0, change: analysisData.stats.change_percentage },
  ];

  // Impact assessment
  const impactData = [
    { category: 'Vegetation', value: Math.abs((analysisData.ndvi?.after?.stats?.mean || 0) - (analysisData.ndvi?.before?.stats?.mean || 0)) * 100 },
    { category: 'Land Cover', value: analysisData.stats.change_percentage },
    { category: 'Impact', value: analysisData.stats.change_percentage > 10 ? 85 : analysisData.stats.change_percentage > 5 ? 50 : 25 },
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

      {/* Analytics Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="glass border-white/20 mb-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="temporal">Temporal</TabsTrigger>
          <TabsTrigger value="impact">Impact</TabsTrigger>
          <TabsTrigger value="details">Details</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Change Distribution */}
            <Card className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Change Distribution</h3>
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
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.95)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff', zIndex: 1000 }} />
                </PieChart>
              </ResponsiveContainer>
            </Card>

            {/* NDVI Comparison */}
            <Card className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">NDVI Comparison</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={ndviComparison}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="metric" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.95)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff', zIndex: 1000 }} />
                  <Bar dataKey="before" fill="#00eaff" name="Before" />
                  <Bar dataKey="after" fill="#a855f7" name="After" />
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabsContent>

        {/* Temporal Tab */}
        <TabsContent value="temporal" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">NDVI Trend</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={temporalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.95)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff', zIndex: 1000 }} />
                  <Line type="monotone" dataKey="ndvi" stroke="#4ade80" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Card>

            <Card className="glass-card p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Change Over Time</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={temporalData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="date" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.95)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff', zIndex: 1000 }} />
                  <Line type="monotone" dataKey="change" stroke="#a855f7" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </div>
        </TabsContent>

        {/* Impact Tab */}
        <TabsContent value="impact" className="space-y-4">
          <Card className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Impact Assessment</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={impactData}>
                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                <PolarAngleAxis dataKey="category" stroke="#9ca3af" />
                <PolarRadiusAxis stroke="#9ca3af" />
                <Radar name="Impact" dataKey="value" stroke="#a855f7" fill="#a855f7" fillOpacity={0.6} />
                <Tooltip contentStyle={{ backgroundColor: 'rgba(0,0,0,0.95)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: '8px', color: '#fff', zIndex: 1000 }} />
              </RadarChart>
            </ResponsiveContainer>
          </Card>
        </TabsContent>

        {/* Details Tab */}
        <TabsContent value="details" className="space-y-4">
          <Card className="glass-card p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Analysis Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-400">Location</p>
                <p className="text-white font-medium">{analysisData.location.display_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Date Range</p>
                <p className="text-white font-medium">{analysisData.dates.before} to {analysisData.dates.after}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Detection Model</p>
                <p className="text-white font-medium">{analysisData.meta.model.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Sentinel Hub</p>
                <p className="text-white font-medium">{analysisData.meta.sentinel.used ? `Active (${analysisData.meta.sentinel.resolution_m}m)` : 'Fallback'}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">Polygons Detected</p>
                <p className="text-white font-medium">{analysisData.polygons?.features?.length || 0}</p>
              </div>
              <div>
                <p className="text-sm text-gray-400">NDVI Change</p>
                <p className="text-white font-medium">{((analysisData.ndvi?.after?.stats?.mean || 0) - (analysisData.ndvi?.before?.stats?.mean || 0)).toFixed(3)}</p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AnalyticsView;
