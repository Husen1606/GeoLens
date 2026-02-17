// Hotspot utilities - process polygons into ranked hotspots
import { point, centroid } from '@turf/turf';

export const processHotspots = (polygons, changePercentage, ndviBefore, ndviAfter) => {
  if (!polygons?.features?.length) return [];

  return polygons.features.map((feature, idx) => {
    const center = centroid(feature);
    const coords = center.geometry.coordinates;
    
    // Calculate area (rough approximation)
    const bounds = feature.geometry.coordinates[0];
    const area = calculatePolygonArea(bounds);
    
    // Assign change intensity (distribute around overall change %)
    const variance = (Math.random() - 0.5) * changePercentage * 0.4;
    const hotspotChange = Math.max(0.1, changePercentage + variance);
    
    // Color based on change intensity
    let color;
    if (hotspotChange > 15) color = '#ef4444'; // red
    else if (hotspotChange > 8) color = '#f97316'; // orange
    else if (hotspotChange > 4) color = '#eab308'; // yellow
    else color = '#84cc16'; // green
    
    return {
      id: `hotspot-${idx}`,
      name: null, // Will be geocoded
      coords: [coords[0], coords[1]],
      changePercent: hotspotChange,
      area: area,
      ndviChange: ndviAfter - ndviBefore,
      color: color,
      feature: feature,
    };
  }).sort((a, b) => b.changePercent - a.changePercent);
};

const calculatePolygonArea = (coords) => {
  // Simple bounding box area in km²
  const lats = coords.map(c => c[1]);
  const lons = coords.map(c => c[0]);
  const latDiff = Math.max(...lats) - Math.min(...lats);
  const lonDiff = Math.max(...lons) - Math.min(...lons);
  return (latDiff * lonDiff * 111 * 111).toFixed(2); // rough km²
};

export const reverseGeocode = async (lat, lon) => {
  try {
    const response = await fetch(
      `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&zoom=16`
    );
    const data = await response.json();
    return data.address?.suburb || data.address?.neighbourhood || data.address?.city_district || null;
  } catch {
    return null;
  }
};
