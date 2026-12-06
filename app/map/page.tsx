'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { Box, Container, Typography, Chip, CircularProgress, Alert, Dialog, DialogContent, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { getLocations } from '@/lib/locations';
import { FeaturedLocation } from '@/components/FeaturedLocation';
import type { Location } from '@/types/location';

const WorldMap = dynamic(
  () => import('@/components/WorldMap').then((module) => module.WorldMap),
  {
    ssr: false,
    loading: () => (
      <Box sx={{ height: { xs: 450, md: 600 }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    ),
  },
);

export default function MapPage() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [category, setCategory] = useState('All locations');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadLocations() {
      try {
        const results = await getLocations();
        setLocations(results);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load locations.');
      } finally {
        setLoading(false);
      }
    }

    loadLocations();
  }, []);

  const categories = ['All locations', ...new Set(locations.map((location) => location.category))];

  const filteredLocations = locations.filter((location) => {
    return category === 'All locations' || location.category === category;
  });

  const discoverLocation = () => {
    const availableLocations = filteredLocations.filter((location) => location.id !== selectedLocation?.id);

    if (availableLocations.length === 0) return;

    const randomIndex = Math.floor(Math.random() * availableLocations.length);
    setSelectedLocation(availableLocations[randomIndex]);
  };

  return (
    <Container maxWidth='lg' sx={{ py: { xs: 4, md: 6 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography color='primary' sx={{ fontSize: 12, letterSpacing: 3, mb: 2 }}>
          THE GLOBAL ARCHIVE / WORLD MAP
        </Typography>

        <Typography variant='h1' sx={{ fontSize: { xs: 36, md: 56 }, fontWeight: 700, mb: 2 }}>
          Explore the extraordinary.
        </Typography>

        <Typography color='text.secondary' sx={{ fontSize: 18 }}>
          Discover places that feel impossible, scattered across our planet.
        </Typography>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity='error'>{error}</Alert>
      ) : (
        <>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3 }}>
            {categories.map((item) => (
              <Chip key={item} label={item} onClick={() => setCategory(item)} color={category === item ? 'primary' : 'default'} variant={category === item ? 'filled' : 'outlined'} />
            ))}
          </Box>

          <WorldMap locations={filteredLocations} onSelect={setSelectedLocation} />

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mt: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <LocationOnIcon color='primary' fontSize='small' />
              <Typography variant='body2' color='text.secondary'>
                {filteredLocations.length} extraordinary {filteredLocations.length === 1 ? 'location' : 'locations'}
              </Typography>
            </Box>

            <Typography variant='body2' color='text.secondary'>
              Select a marker to discover more.
            </Typography>
          </Box>
        </>
      )}

      <Dialog open={Boolean(selectedLocation)} onClose={() => setSelectedLocation(null)} maxWidth='md' fullWidth aria-label='Location details'>
        <DialogContent sx={{ p: 0, position: 'relative' }}>
          <IconButton onClick={() => setSelectedLocation(null)} aria-label='Close location details' sx={{ position: 'absolute', top: 12, right: 12, zIndex: 1, bgcolor: 'background.paper' }}>
            <CloseIcon />
          </IconButton>

          {selectedLocation && (
            <FeaturedLocation location={selectedLocation} onDiscover={discoverLocation} />
          )}
        </DialogContent>
      </Dialog>
    </Container>
  );
}