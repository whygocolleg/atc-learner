'use client';

import { useEffect, useRef } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { AirportInfo, DialogueLocation, SituationType } from '@/types/analysis';

const TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN ?? '';

const SITUATION_COLOR: Record<SituationType, string> = {
  landing:   '#7bd0ff',
  takeoff:   '#a8d5a2',
  emergency: '#ff4444',
  taxi:      '#7bd0ff',
  pushback:  '#7bd0ff',
  holding:   '#aaaaaa',
};

function parseRunwayHeading(runway: string | null): number | null {
  if (!runway) return null;
  const num = parseInt(runway, 10);
  if (isNaN(num) || num < 1 || num > 36) return null;
  return num * 10;
}

// Returns [lng, lat] offset from origin by distKm along headingDeg
function destCoord(
  lat: number, lon: number, headingDeg: number, distKm: number
): [number, number] {
  const R = 6371;
  const d = distKm / R;
  const θ = (headingDeg * Math.PI) / 180;
  const φ1 = (lat * Math.PI) / 180;
  const λ1 = (lon * Math.PI) / 180;
  const φ2 = Math.asin(
    Math.sin(φ1) * Math.cos(d) + Math.cos(φ1) * Math.sin(d) * Math.cos(θ)
  );
  const λ2 =
    λ1 +
    Math.atan2(
      Math.sin(θ) * Math.sin(d) * Math.cos(φ1),
      Math.cos(d) - Math.sin(φ1) * Math.sin(φ2)
    );
  return [(λ2 * 180) / Math.PI, (φ2 * 180) / Math.PI];
}

interface Props {
  airport: AirportInfo;
  selectedLocation?: DialogueLocation | null;
}

function CssFallback({ airport }: { airport: AirportInfo }) {
  return (
    <div className="absolute inset-0 bg-surface-dim overflow-hidden">
      <div className="grid-bg absolute inset-0 opacity-60" />
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-[700px] border border-secondary/10 rounded-full" />
        <div className="absolute w-[450px] h-[450px] border border-secondary/10 rounded-full" />
        <div className="absolute w-[220px] h-[220px] border border-secondary/10 rounded-full" />
        <div className="radar-scan" />
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="text-center opacity-15">
          <p className="font-data-value text-secondary text-7xl font-bold tracking-widest">
            {airport.icao}
          </p>
          <p className="font-data-label text-secondary text-xs mt-2">
            {airport.lat.toFixed(4)}°N &nbsp; {airport.lon.toFixed(4)}°E
          </p>
        </div>
      </div>
    </div>
  );
}

export default function MapVisualizer({ airport, selectedLocation }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<mapboxgl.Map | null>(null);
  const airplaneMarkerRef = useRef<mapboxgl.Marker | null>(null);

  // 1. Map Initialization
  useEffect(() => {
    if (!TOKEN || !containerRef.current) return;

    mapboxgl.accessToken = TOKEN;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: [airport.lon, airport.lat],
      zoom: 11,
      pitch: 40,
      antialias: true,
      attributionControl: false,
    });

    mapInstanceRef.current = map;

    const color = SITUATION_COLOR[airport.situation_type] ?? '#7bd0ff';
    const heading = parseRunwayHeading(airport.runway);

    // Pulsing HTML marker for the airport
    const markerEl = document.createElement('div');
    markerEl.className =
      airport.situation_type === 'emergency' ? 'map-marker map-marker--emergency' : 'map-marker';
    new mapboxgl.Marker({ element: markerEl, anchor: 'center' })
      .setLngLat([airport.lon, airport.lat])
      .addTo(map);

    map.on('load', () => {
      // Runway centerline
      if (heading !== null) {
        const opp = (heading + 180) % 360;
        const p1 = destCoord(airport.lat, airport.lon, heading, 1.8);
        const p2 = destCoord(airport.lat, airport.lon, opp, 1.8);

        map.addSource('runway', {
          type: 'geojson',
          data: {
            type: 'Feature',
            geometry: { type: 'LineString', coordinates: [p1, p2] },
            properties: {},
          },
        });

        map.addLayer({
          id: 'runway-glow',
          type: 'line',
          source: 'runway',
          paint: {
            'line-color': color,
            'line-width': 22,
            'line-opacity': 0.12,
            'line-blur': 8,
          },
        });
        map.addLayer({
          id: 'runway-core',
          type: 'line',
          source: 'runway',
          paint: {
            'line-color': color,
            'line-width': 4,
            'line-opacity': 0.85,
          },
        });
      }

      // Approach / departure dashed path
      if (
        (airport.situation_type === 'landing' || airport.situation_type === 'takeoff') &&
        heading !== null
      ) {
        const isLanding = airport.situation_type === 'landing';
        const pathHeading = isLanding ? (heading + 180) % 360 : heading;
        const far = destCoord(airport.lat, airport.lon, pathHeading, 12);
        const center: [number, number] = [airport.lon, airport.lat];

        map.addSource('flight-path', {
          type: 'geojson',
          data: {
            type: 'Feature',
            geometry: {
              type: 'LineString',
              coordinates: isLanding ? [far, center] : [center, far],
            },
            properties: {},
          },
        });

        map.addLayer({
          id: 'flight-path-line',
          type: 'line',
          source: 'flight-path',
          paint: {
            'line-color': color,
            'line-width': 2,
            'line-opacity': 0.55,
            'line-dasharray': [6, 5],
          },
        });
      }

      // Emergency outer ring via circle layer
      if (airport.situation_type === 'emergency') {
        map.addSource('airport-pt', {
          type: 'geojson',
          data: {
            type: 'Feature',
            geometry: { type: 'Point', coordinates: [airport.lon, airport.lat] },
            properties: {},
          },
        });
        map.addLayer({
          id: 'emergency-ring',
          type: 'circle',
          source: 'airport-pt',
          paint: {
            'circle-radius': 50,
            'circle-color': 'transparent',
            'circle-stroke-width': 3,
            'circle-stroke-color': '#ff4444',
            'circle-stroke-opacity': 0.55,
          },
        });
      }

      // Initial Cinematic fly-in (only if no selectedLocation is active yet)
      if (!selectedLocation) {
        map.flyTo({
          center: [airport.lon, airport.lat],
          zoom: 13.5,
          pitch: 52,
          speed: 0.65,
          curve: 1.5,
        });
      }
    });

    return () => {
      if (airplaneMarkerRef.current) {
        airplaneMarkerRef.current.remove();
        airplaneMarkerRef.current = null;
      }
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [airport]);

  // 2. Handle selectedLocation changes (Airplane Marker & Camera FlyTo)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedLocation) return;

    const coordinates: [number, number] = [selectedLocation.lon, selectedLocation.lat];

    if (!airplaneMarkerRef.current) {
      // Create a glowing, rotating airplane marker
      const el = document.createElement('div');
      el.className = 'w-9 h-9 flex items-center justify-center relative';
      el.innerHTML = `
        <div class="absolute w-8 h-8 bg-[#7bd0ff]/20 rounded-full animate-ping pointer-events-none" />
        <svg viewBox="0 0 24 24" width="32" height="32" fill="#7bd0ff" style="filter: drop-shadow(0 0 6px rgba(123, 208, 255, 0.9));">
          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5l8 2.5z"/>
        </svg>
      `;

      const marker = new mapboxgl.Marker({
        element: el,
        rotationAlignment: 'map',
        pitchAlignment: 'map',
      })
        .setLngLat(coordinates)
        .setRotation(selectedLocation.heading)
        .addTo(map);

      airplaneMarkerRef.current = marker;
    } else {
      // Update existing marker position & rotation
      airplaneMarkerRef.current.setLngLat(coordinates);
      airplaneMarkerRef.current.setRotation(selectedLocation.heading);
    }

    // Smoothly fly camera to airplane position, rotating bearing to align with plane's flight heading
    map.flyTo({
      center: coordinates,
      zoom: 14.8,
      pitch: 58,
      bearing: selectedLocation.heading, // Point camera in direction of flight
      duration: 1600,
      essential: true,
    });
  }, [selectedLocation]);

  if (!TOKEN) return <CssFallback airport={airport} />;

  return <div ref={containerRef} className="absolute inset-0 w-full h-full" />;
}
