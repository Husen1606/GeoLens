import React, { useState, useEffect, useRef } from 'react';
import { Map, Source, Layer, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import { Layers, Image as ImageIcon, Download, Settings, X } from 'lucide-react';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Card } from './ui/card';
import useAnalysisStore from '../store/analysisStore';

const MapView = () => {
  const { analysisData, mapCenter, mapBounds } = useAnalysisStore();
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
    <div className="h-full w-full relative rounded-xl overflow-hidden" data-testid="map-view">
      <Map
        ref={mapRef}
        {...viewState}
        onMove={(evt) => setViewState(evt.viewState)}
        style={{ width: '100%', height: '100%' }}
        mapStyle={{
          version: 8,
          sources: {
            'raster-tiles': {
              type: 'raster',
              tiles: ['https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'],
              tileSize: 256
            }
          },
          layers: [{
            id: 'simple-tiles',
            type: 'raster',
            source: 'raster-tiles',
            minzoom: 0,
            maxzoom: 22
          }]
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

      {/* Floating controls - only show when toggled */}
      {showControls && (
        <Card className="absolute top-16 left-4 bg-black/90 border-white/20 p-4 space-y-3 z-10" data-testid="map-controls">
          <div className="text-sm font-semibold text-white mb-2">
            Layer Controls
          </div>
          
          <div className="space-y-2">
            <Button
              data-testid="toggle-image-overlay-button"
              size="sm"
              variant="outline"
              className={`w-full justify-start ${showImageOverlay ? 'bg-white/20 border-white/40 text-white' : 'border-white/20 text-white/70'}`}
              onClick={() => setShowImageOverlay(!showImageOverlay)}
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              Satellite Image
            </Button>

            {showImageOverlay && (
              <Button
                data-testid="toggle-image-button"
                size="sm"
                variant="outline"
                className="w-full justify-start border-white/20 text-cyan-400 ml-4"
                onClick={() => setShowBefore(!showBefore)}
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                {showBefore ? 'Before' : 'After'}
              </Button>
            )}
            
            <Button
              data-testid="toggle-mask-button"
              size="sm"
              variant="outline"
              className={`w-full justify-start ${showMask ? 'bg-white/20 border-white/40 text-white' : 'border-white/20 text-white/70'}`}
              onClick={() => setShowMask(!showMask)}
            >
              <Layers className="w-4 h-4 mr-2" />
              Change Mask
            </Button>
            
            <Button
              data-testid="toggle-polygons-button"
              size="sm"
              variant="outline"
              className={`w-full justify-start ${showPolygons ? 'bg-white/20 border-white/40 text-white' : 'border-white/20 text-white/70'}`}
              onClick={() => setShowPolygons(!showPolygons)}
            >
              <Layers className="w-4 h-4 mr-2" />
              Polygons
            </Button>
          </div>

          {showMask && (
            <div className="pt-2">
              <label className="text-xs text-white/70 mb-2 block">
                Mask Opacity: {Math.round(maskOpacity * 100)}%
              </label>
              <Slider
                data-testid="opacity-slider"
                value={[maskOpacity]}
                onValueChange={([value]) => setMaskOpacity(value)}
                min={0}
                max={1}
                step={0.1}
                className="w-full"
              />
            </div>
          )}

          <Button
            data-testid="download-data-button"
            size="sm"
            variant="outline"
            className="w-full justify-start border-cyan-500/30 text-cyan-400"
            onClick={handleDownload}
          >
            <Download className="w-4 h-4 mr-2" />
            Download Data
          </Button>
        </Card>
      )}

      {/* Location info */}
      {analysisData && (
        <Card className="absolute bottom-4 left-4 bg-black/90 border-white/20 p-4 z-10" data-testid="location-info">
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
  );
};

export default MapView;
