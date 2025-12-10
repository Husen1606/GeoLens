import React, { useState, useEffect, useRef } from 'react';
import { Map, Source, Layer, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import maplibregl from 'maplibre-gl';
import { Layers, Image as ImageIcon, Download, Settings, X, MapPin, TrendingUp } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import useAnalysisStore from '../store/analysisStore';
import HotspotsMapView from './map/HotspotsMapView';

// Global fix for getSky compatibility issue
if (typeof maplibregl !== 'undefined' && maplibregl.Map) {
  const originalOnAdd = maplibregl.Map.prototype._onStyleLoad;
  if (originalOnAdd && !maplibregl.Map.prototype.getSky) {
    maplibregl.Map.prototype.getSky = function() { return {}; };
    maplibregl.Map.prototype.setSky = function() {};
  }
}

const MapView = () => {
  const { analysisData, mapCenter, mapBounds } = useAnalysisStore();
  const [mapTab, setMapTab] = useState('citywise');
  const [viewState, setViewState] = useState({
    longitude: 78.9629,  // India center
    latitude: 20.5937,
    zoom: 4,
  });
  const [showBefore, setShowBefore] = useState(true);
  const [showMask, setShowMask] = useState(true);
  const [maskOpacity, setMaskOpacity] = useState(0.7);
  const [showPolygons, setShowPolygons] = useState(true);
  const [showImageOverlay, setShowImageOverlay] = useState(true);
  const [showControls, setShowControls] = useState(false);
  const mapRef = useRef(null);

  useEffect(() => {
    if (mapCenter) {
      setViewState({
        longitude: mapCenter.lon,
        latitude: mapCenter.lat,
        zoom: 12,
      });
    } else if (analysisData?.location) {
      setViewState({
        longitude: analysisData.location.lon,
        latitude: analysisData.location.lat,
        zoom: 12,
      });
    }
  }, [mapCenter, analysisData]);

  useEffect(() => {
    if (analysisData?.bounds && mapRef.current) {
      const bounds = analysisData.bounds;
      mapRef.current.fitBounds(
        [[bounds.west, bounds.south], [bounds.east, bounds.north]],
        { padding: 40, duration: 1000 }
      );
    }
  }, [analysisData]);

  const handleDownload = () => {
    if (!analysisData) return;
    
    const data = {
      location: analysisData.location,
      dates: analysisData.dates,
      stats: analysisData.stats,
      ndvi: analysisData.ndvi,
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `geolens-analysis-${Date.now()}.json`;
    a.click();
  };

  return (
    <div className="h-full w-full" data-testid="map-view">
      <Tabs value={mapTab} onValueChange={setMapTab} className="h-full flex flex-col">
        <TabsList className="glass border-purple-500/20 mb-2 w-fit">
          <TabsTrigger value="citywise" className="data-[state=active]:bg-purple-600">
            <MapPin className="w-4 h-4 mr-2" />
            Citywise
          </TabsTrigger>
          <TabsTrigger value="hotspots" className="data-[state=active]:bg-purple-600">
            <TrendingUp className="w-4 h-4 mr-2" />
            Hotspots
          </TabsTrigger>
        </TabsList>

        <TabsContent value="citywise" className="flex-1 m-0">
          <div className="h-full w-full relative rounded-xl overflow-hidden">
            <Map
        ref={mapRef}
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        onLoad={(evt) => {
          // Prevent getSky error by ensuring compatibility
          const map = evt.target;
          if (map && typeof map.getSky === 'undefined') {
            map.getSky = () => ({});
            map.setSky = () => {};
          }
        }}
        style={{ width: '100%', height: '100%' }}
        mapStyle={{
          version: 8,
          sources: {
            'satellite': {
              type: 'raster',
              tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
              tileSize: 256
            },
            'labels': {
              type: 'raster',
              tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}'],
              tileSize: 256
            }
          },
          layers: [
            {
              id: 'satellite-layer',
              type: 'raster',
              source: 'satellite'
            },
            {
              id: 'labels-layer',
              type: 'raster',
              source: 'labels'
            }
          ]
        }}
        data-testid="map-container"
      >
        <NavigationControl position="top-right" />

        {/* Image overlay for before/after */}
        {analysisData?.images && showImageOverlay && analysisData.bounds && (
          <Source
            type="image"
            url={showBefore ? analysisData.images.before_image_base64 : analysisData.images.after_image_base64}
            coordinates={[
              [analysisData.bounds.west, analysisData.bounds.north],
              [analysisData.bounds.east, analysisData.bounds.north],
              [analysisData.bounds.east, analysisData.bounds.south],
              [analysisData.bounds.west, analysisData.bounds.south],
            ]}
          >
            <Layer
              id="satellite-image"
              type="raster"
              paint={{
                'raster-opacity': 0.9,
              }}
            />
          </Source>
        )}

        {/* Change mask overlay */}
        {analysisData?.images?.mask_base64 && showMask && analysisData.bounds && (
          <Source
            type="image"
            url={analysisData.images.mask_base64}
            coordinates={[
              [analysisData.bounds.west, analysisData.bounds.north],
              [analysisData.bounds.east, analysisData.bounds.north],
              [analysisData.bounds.east, analysisData.bounds.south],
              [analysisData.bounds.west, analysisData.bounds.south],
            ]}
          >
            <Layer
              id="change-mask"
              type="raster"
              paint={{
                'raster-opacity': maskOpacity,
              }}
            />
          </Source>
        )}

        {/* Polygons layer */}
        {analysisData?.polygons && showPolygons && (
          <Source type="geojson" data={analysisData.polygons}>
            <Layer
              id="polygons-fill"
              type="fill"
              paint={{
                'fill-color': '#a855f7',
                'fill-opacity': 0.3,
              }}
            />
            <Layer
              id="polygons-outline"
              type="line"
              paint={{
                'line-color': '#00eaff',
                'line-width': 2,
              }}
            />
          </Source>
        )}

        {/* Bounds rectangle */}
        {analysisData?.bounds && (
          <Source
            type="geojson"
            data={{
              type: 'Feature',
              geometry: {
                type: 'Polygon',
                coordinates: [[
                  [analysisData.bounds.west, analysisData.bounds.north],
                  [analysisData.bounds.east, analysisData.bounds.north],
                  [analysisData.bounds.east, analysisData.bounds.south],
                  [analysisData.bounds.west, analysisData.bounds.south],
                  [analysisData.bounds.west, analysisData.bounds.north],
                ]],
              },
            }}
          >
            <Layer
              id="bbox-outline"
              type="line"
              paint={{
                'line-color': '#ffd369',
                'line-width': 2,
                'line-dasharray': [2, 2],
              }}
            />
          </Source>
        )}
      </Map>

      {/* Compact Layer Controls Toggle Button */}
      <div className="absolute top-4 left-4 z-10">
        <Button
          data-testid="toggle-controls-button"
          size="icon"
          className="bg-black/80 hover:bg-black text-white border border-white/20"
          onClick={() => setShowControls(!showControls)}
        >
          {showControls ? <X className="w-5 h-5" /> : <Settings className="w-5 h-5" />}
        </Button>
      </div>

      {/* Compact Floating controls */}
      {showControls && (
        <Card className="absolute top-16 left-4 bg-black/95 border-white/20 p-2 z-10 w-40" data-testid="map-controls">
          <div className="space-y-1">
            <Button
              data-testid="toggle-image-button"
              size="sm"
              variant="ghost"
              className="w-full justify-start text-xs h-8 text-white hover:bg-white/10"
              onClick={() => setShowBefore(!showBefore)}
            >
              {showBefore ? 'Before' : 'After'}
            </Button>
            
            <Button
              data-testid="toggle-mask-button"
              size="sm"
              variant="ghost"
              className="w-full justify-start text-xs h-8 text-white hover:bg-white/10"
              onClick={() => setShowMask(!showMask)}
            >
              Mask {showMask ? 'ON' : 'OFF'}
            </Button>
            
            <Button
              data-testid="toggle-polygons-button"
              size="sm"
              variant="ghost"
              className="w-full justify-start text-xs h-8 text-white hover:bg-white/10"
              onClick={() => setShowPolygons(!showPolygons)}
            >
              Polygons {showPolygons ? 'ON' : 'OFF'}
            </Button>
          </div>
        </Card>
      )}

      {/* Location info & Hotspots */}
      {analysisData && (
        <Card className="absolute bottom-4 left-4 bg-black/90 border-white/20 p-4 z-10 max-w-sm" data-testid="location-info">
          <div className="text-sm text-gray-300">
            <div className="font-semibold text-white mb-1">
              {analysisData.location.display_name}
            </div>
            <div className="text-xs text-gray-400">
              {analysisData.location.lat.toFixed(4)}, {analysisData.location.lon.toFixed(4)}
            </div>
            <div className="text-xs text-cyan-400 mt-2">
              {analysisData.dates.before} → {analysisData.dates.after}
            </div>

            {/* Change Hotspots Section */}
            <div className="mt-4 pt-3 border-t border-white/10">
              <div className="text-xs font-semibold text-white mb-2">Change Hotspots</div>
              
              {/* Most Changed Areas */}
              <div className="mb-2">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  <span className="text-xs text-gray-400">Most Changed:</span>
                </div>
                <div className="text-xs text-red-400 ml-4">
                  {analysisData.stats.change_percentage > 15 ? 'High impact zones detected' 
                   : analysisData.stats.change_percentage > 8 ? 'Moderate change areas'
                   : 'Low change intensity'}
                </div>
                <div className="text-xs text-gray-500 ml-4">
                  {analysisData.stats.changed_pixels.toLocaleString()} pixels affected
                </div>
              </div>

              {/* Stable Zones */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-gray-400">Stable Zones:</span>
                </div>
                <div className="text-xs text-green-400 ml-4">
                  {((100 - analysisData.stats.change_percentage)).toFixed(1)}% unchanged
                </div>
                <div className="text-xs text-gray-500 ml-4">
                  {analysisData.stats.unchanged_pixels.toLocaleString()} pixels stable
                </div>
              </div>
            </div>
          </div>
        </Card>
      )}

      {/* Fallback mode indicator */}
      {analysisData?.meta?.fallback && (
        <Card className="absolute top-4 right-4 bg-yellow-500/10 border-yellow-500/30 p-3 z-10" data-testid="fallback-banner">
          <p className="text-sm text-yellow-400">
            <strong>Demo Mode:</strong> Using sample data
          </p>
        </Card>
      )}
          </div>
        </TabsContent>

        <TabsContent value="hotspots" className="flex-1 m-0">
          <HotspotsMapView />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MapView;
