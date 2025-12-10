import React, { useState, useEffect, useRef } from 'react';
import { Map, Source, Layer, NavigationControl, Marker } from 'react-map-gl/maplibre';
import maplibregl from 'maplibre-gl';
import { MapPin, TrendingUp, Maximize2 } from 'lucide-react';
import { Card } from '../ui/card';
import { Button } from '../ui/button';
import useAnalysisStore from '../../store/analysisStore';
import { processHotspots, reverseGeocode } from '../../lib/hotspotUtils';

// Global fix for getSky compatibility issue
if (typeof maplibregl !== 'undefined' && maplibregl.Map && !maplibregl.Map.prototype.getSky) {
  maplibregl.Map.prototype.getSky = function() { return {}; };
  maplibregl.Map.prototype.setSky = function() {};
}

const HotspotsMapView = () => {
  const { analysisData } = useAnalysisStore();
  const [hotspots, setHotspots] = useState([]);
  const [selectedHotspot, setSelectedHotspot] = useState(null);
  const [viewState, setViewState] = useState({
    longitude: 0,
    latitude: 0,
    zoom: 12,
  });
  const mapRef = useRef(null);

  useEffect(() => {
    if (!analysisData) return;

    const processed = processHotspots(
      analysisData.polygons,
      analysisData.stats.change_percentage,
      analysisData.ndvi?.before?.stats?.mean || 0,
      analysisData.ndvi?.after?.stats?.mean || 0
    );

    // Geocode hotspot names
    processed.forEach(async (h, idx) => {
      const name = await reverseGeocode(h.coords[1], h.coords[0]);
      h.name = name || `Hotspot ${idx + 1}`;
    });

    setHotspots(processed);

    if (analysisData.location) {
      setViewState({
        longitude: analysisData.location.lon,
        latitude: analysisData.location.lat,
        zoom: 12,
      });
    }
  }, [analysisData]);

  useEffect(() => {
    if (analysisData?.bounds && mapRef.current) {
      const bounds = analysisData.bounds;
      mapRef.current.fitBounds(
        [[bounds.west, bounds.south], [bounds.east, bounds.north]],
        { padding: 60, duration: 1000 }
      );
    }
  }, [analysisData]);

  const zoomToHotspot = (hotspot) => {
    setSelectedHotspot(hotspot);
    if (mapRef.current) {
      mapRef.current.flyTo({
        center: hotspot.coords,
        zoom: 14,
        duration: 1500,
      });
    }
  };

  if (!analysisData) {
    return (
      <div className="h-full flex items-center justify-center text-gray-400">
        <p>No analysis data available</p>
      </div>
    );
  }

  return (
    <div className="h-full flex gap-4">
      {/* Left Panel - Hotspot List */}
      <div className="w-80 flex-shrink-0 overflow-y-auto space-y-2" style={{ maxHeight: 'calc(100vh - 200px)' }}>
        <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-purple-400" />
          Change Hotspots ({hotspots.length})
        </h3>

        {hotspots.map((h, idx) => (
          <Card
            key={h.id}
            className="glass-card p-3 cursor-pointer hover:border-purple-500/50 transition-all"
            onClick={() => zoomToHotspot(h)}
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: h.color }}
                />
                <span className="text-sm font-semibold text-white">
                  {h.name || `Loading...`}
                </span>
              </div>
              <span className="text-xs text-gray-500">#{idx + 1}</span>
            </div>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Change:</span>
                <span className="text-purple-400 font-semibold">
                  {h.changePercent.toFixed(1)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Area:</span>
                <span className="text-cyan-400">{h.area} km²</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">NDVI Δ:</span>
                <span className={h.ndviChange > 0 ? 'text-green-400' : 'text-red-400'}>
                  {h.ndviChange > 0 ? '+' : ''}{(h.ndviChange * 100).toFixed(1)}%
                </span>
              </div>
            </div>

            <Button
              size="sm"
              className="w-full mt-2 bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 text-xs h-7"
              onClick={(e) => {
                e.stopPropagation();
                zoomToHotspot(h);
              }}
            >
              <Maximize2 className="w-3 h-3 mr-1" />
              View on Map
            </Button>
          </Card>
        ))}
      </div>

      {/* Right Panel - Map */}
      <div className="flex-1 relative">
        <Map
          ref={mapRef}
          {...viewState}
          onMove={evt => setViewState(evt.viewState)}
          onLoad={(evt) => {
            // Prevent getSky error by ensuring compatibility
            const map = evt.target;
            if (map && typeof map.getSky === 'undefined') {
              map.getSky = () => ({});
              map.setSky = () => {};
            }
          }}
          style={{ width: '100%', height: '100%' }}
          mapStyle="https://api.maptiler.com/maps/hybrid/style.json?key=get_your_own_key"
        >
          <NavigationControl position="top-right" />

          {/* Main Bounding Polygon */}
          {analysisData.bounds && (
            <Source
              id="bounds-outline"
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
                id="bounds-line"
                type="line"
                paint={{
                  'line-color': '#ffffff',
                  'line-width': 2,
                  'line-dasharray': [4, 2],
                }}
              />
            </Source>
          )}

          {/* Hotspot Polygons */}
          {hotspots.map((h) => (
            <Source key={h.id} id={h.id} type="geojson" data={h.feature}>
              <Layer
                id={`${h.id}-fill`}
                type="fill"
                paint={{
                  'fill-color': h.color,
                  'fill-opacity': selectedHotspot?.id === h.id ? 0.6 : 0.4,
                }}
              />
              <Layer
                id={`${h.id}-line`}
                type="line"
                paint={{
                  'line-color': h.color,
                  'line-width': selectedHotspot?.id === h.id ? 3 : 2,
                }}
              />
            </Source>
          ))}

          {/* Hotspot Markers */}
          {hotspots.map((h) => (
            <Marker
              key={`marker-${h.id}`}
              longitude={h.coords[0]}
              latitude={h.coords[1]}
              anchor="bottom"
            >
              <MapPin
                className="w-5 h-5 cursor-pointer"
                style={{ color: h.color }}
                onClick={() => zoomToHotspot(h)}
              />
            </Marker>
          ))}
        </Map>

        {/* Selected Hotspot Info */}
        {selectedHotspot && (
          <Card className="absolute top-4 left-4 bg-black/90 border-white/20 p-4 z-10 max-w-xs">
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: selectedHotspot.color }}
              />
              <span className="text-white font-semibold">{selectedHotspot.name}</span>
            </div>
            <div className="space-y-1 text-xs text-gray-300">
              <div>Change: <span className="text-purple-400">{selectedHotspot.changePercent.toFixed(1)}%</span></div>
              <div>Area: <span className="text-cyan-400">{selectedHotspot.area} km²</span></div>
              <div>NDVI: <span className={selectedHotspot.ndviChange > 0 ? 'text-green-400' : 'text-red-400'}>
                {selectedHotspot.ndviChange > 0 ? '+' : ''}{(selectedHotspot.ndviChange * 100).toFixed(1)}%
              </span></div>
            </div>
            <Button
              size="sm"
              variant="ghost"
              className="w-full mt-2 text-xs text-gray-400"
              onClick={() => setSelectedHotspot(null)}
            >
              Close
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
};

export default HotspotsMapView;
