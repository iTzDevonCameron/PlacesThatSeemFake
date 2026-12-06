'use client';

import { useEffect, useRef } from 'react';
import { Box } from '@mui/material';
import L from 'leaflet';
import { useThemeContext } from '@/context/themeContext';
import type { Location } from '@/types/location';
import 'leaflet/dist/leaflet.css';

interface WorldMapProps {
  locations: Location[];
  onSelect: (location: Location) => void;
}

export function WorldMap({ locations, onSelect }: WorldMapProps) {
  const { mode } = useThemeContext();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const map = L.map(containerRef.current, {
      center: [20, 0],
      zoom: 2,
      minZoom: 2,
      maxZoom: 18,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    mapRef.current = map;
    markersRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapRef.current = null;
      markersRef.current = null;
    };
  }, []);

  useEffect(() => {
    const markers = markersRef.current;

    if (!markers) return;

    markers.clearLayers();

    locations.forEach((location) => {
      const marker = L.circleMarker([location.latitude, location.longitude], {
        radius: 7,
        color: '#63C7B2',
        fillColor: '#63C7B2',
        fillOpacity: 0.8,
        weight: 2,
      });

      const tooltip = document.createElement('span');
      tooltip.textContent = location.name;

      marker.bindTooltip(tooltip, {
        direction: 'top',
        offset: [0, -8],
        opacity: 1,
      });

      marker.on('click', () => onSelect(location));
      marker.addTo(markers);
    });
  }, [locations, onSelect]);

  return (
    <Box sx={{ height: { xs: 450, md: 600 }, width: '100%', borderRadius: 3, overflow: 'hidden', border: 1, borderColor: 'divider' }}>
      <Box ref={containerRef} className={mode === 'dark' ? 'dark-map' : ''} sx={{ height: '100%', width: '100%', zIndex: 0 }} />
    </Box>
  );
}