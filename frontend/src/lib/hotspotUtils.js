// Hotspot utilities - process polygons into ranked hotspots
import { centroid } from '@turf/turf';

export const processHotspots = (polygons, changePercentage, ndviBefore, ndviAfter) => {
  if (!polygons?.features?.length) return [];

  // Define 5 distinct colors from most changed to least changed
  const colors = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e'];

  const allHotspots = polygons.features.map((feature, idx) => {
    const center = centroid(feature);
    const coords = center.geometry.coordinates;
    
    // Calculate area (rough approximation)
    const bounds = feature.geometry.coordinates[0];
    const area = calculatePolygonArea(bounds);
    
    // Assign change intensity (distribute around overall change %)
    const variance = (Math.random() - 0.5) * changePercentage * 0.4;
    const hotspotChange = Math.max(0.1, changePercentage + variance);
    
    return {
      id: `hotspot-${idx}`,
      name: null, // Will be geocoded
      coords: [coords[0], coords[1]],
      changePercent: hotspotChange,
      area: area,
      ndviChange: ndviAfter - ndviBefore,
      feature: feature,
    };
  }).sort((a, b) => b.changePercent - a.changePercent);

  // Limit to top 5 hotspots and assign distinct colors
  return allHotspots.slice(0, 5).map((hotspot, idx) => ({
    ...hotspot,
    color: colors[idx],
  }));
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
