'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Box, Container, Typography, Button, CircularProgress, Alert, Stack } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import PublicIcon from '@mui/icons-material/Public';
import ExploreIcon from '@mui/icons-material/Explore';
import { getLocations } from '@/lib/locations';
import { FeaturedLocation } from '@/components/FeaturedLocation';
import { LocationCard } from '@/components/LocationCard';
import type { Location } from '@/types/location';

export default function Home() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [featuredLocation, setFeaturedLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadLocations() {
      try {
        const results = await getLocations();

        setLocations(results);
        setFeaturedLocation(results[0] ?? null);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load locations.');
      } finally {
        setLoading(false);
      }
    }

    loadLocations();
  }, []);

  const discoverLocation = () => {
    const availableLocations = locations.filter((location) => location.id !== featuredLocation?.id);

    if (availableLocations.length === 0) return;

    const randomIndex = Math.floor(Math.random() * availableLocations.length);
    setFeaturedLocation(availableLocations[randomIndex]);
  };

  const selectLocation = (location: Location) => {
    setFeaturedLocation(location);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const categoryCount = new Set(locations.map((location) => location.category)).size;

  const previewLocations = locations
    .filter((location) => location.id !== featuredLocation?.id)
    .slice(0, 6);

  const statistics = [
    { value: locations.length, label: 'Extraordinary places' },
    { value: categoryCount, label: 'Unique categories' },
    { value: 1, label: 'Extraordinary planet' },
  ];

  return (
    <Container maxWidth='lg' sx={{ py: { xs: 4, md: 6 } }}>
      <Box sx={{ textAlign: 'center', py: { xs: 4, md: 8 }, mb: 4 }}>
        <Typography color='primary' sx={{ fontSize: 12, letterSpacing: 4, mb: 3 }}>
          EARTH IS STRANGER THAN YOU THINK
        </Typography>

        <Typography variant='h1' sx={{ fontSize: { xs: 44, sm: 64, md: 88 }, fontWeight: 700, letterSpacing: -2, lineHeight: 1.1, mb: 3 }}>
          Reality feels{' '}
          <Box component='span' sx={{ color: 'primary.main' }}>
            unreal.
          </Box>
        </Typography>

        <Typography color='text.secondary' sx={{ fontSize: { xs: 16, md: 20 }, maxWidth: 650, mx: 'auto', lineHeight: 1.8, mb: 4 }}>
          Discover extraordinary places hiding in plain sight. Real locations that look like they belong in another world.
        </Typography>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center', alignItems: 'center' }}>
          <Button component={Link} href='/explore' variant='contained' size='large' startIcon={<ExploreIcon />} sx={{ px: 3, py: 1.5, minWidth: 210 }}>
            Explore the archive
          </Button>

          <Button component={Link} href='/map' variant='outlined' size='large' startIcon={<PublicIcon />} sx={{ px: 3, py: 1.5, minWidth: 210 }}>
            World Map
          </Button>
        </Stack>
      </Box>

      {loading && (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      )}

      {error && <Alert severity='error'>{error}</Alert>}

      {!loading && !error && locations.length === 0 && (
        <Alert severity='info'>No locations found.</Alert>
      )}

      {!loading && !error && locations.length > 0 && (
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: { xs: 1, md: 3 }, mb: 6 }}>
          {statistics.map((statistic) => (
            <Box key={statistic.label} sx={{ textAlign: 'center', bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 3, py: { xs: 2, md: 3 }, px: 1 }}>
              <Typography color='primary' sx={{ fontSize: { xs: 28, md: 44 }, fontWeight: 700, mb: 0.5 }}>
                {statistic.value}
              </Typography>

              <Typography color='text.secondary' sx={{ fontSize: { xs: 11, md: 14 } }}>
                {statistic.label}
              </Typography>
            </Box>
          ))}
        </Box>
      )}

      {featuredLocation && (
        <FeaturedLocation location={featuredLocation} onDiscover={discoverLocation} />
      )}

      {previewLocations.length > 0 && (
        <Box sx={{ mt: 8 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 4 }}>
            <Box>
              <Typography color='primary' sx={{ fontSize: 12, letterSpacing: 3, mb: 1 }}>
                THE COLLECTION
              </Typography>

              <Typography variant='h4' sx={{ fontWeight: 700, mb: 1 }}>
                Explore the unknown
              </Typography>

              <Typography color='text.secondary'>
                More places that challenge reality.
              </Typography>
            </Box>

            <Button component={Link} href='/explore' endIcon={<ArrowForwardIcon />}>
              View all locations
            </Button>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
            {previewLocations.map((location) => (
              <LocationCard key={location.id} location={location} onSelect={selectLocation} />
            ))}
          </Box>

          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button component={Link} href='/explore' variant='outlined' size='large' endIcon={<ArrowForwardIcon />}>
              Explore all {locations.length} locations
            </Button>
          </Box>
        </Box>
      )}

      <Box sx={{ mt: 8, pt: 4, borderTop: 1, borderColor: 'divider', textAlign: 'center' }}>
        <PublicIcon color='primary' sx={{ fontSize: 32, mb: 1 }} />

        <Typography sx={{ fontWeight: 700, mb: 1 }}>
          Places That Feel Fake
        </Typography>

        <Typography color='text.secondary' sx={{ fontSize: 13 }}>
          Reality is stranger than fiction.
        </Typography>

        <Stack direction='row' spacing={3} sx={{ justifyContent: 'center', mt: 2 }}>
          <Button component={Link} href='/explore' size='small'>
            Explore
          </Button>

          <Button component={Link} href='/map' size='small'>
            World Map
          </Button>

          <Button component={Link} href='/archive' size='small'>
            My Archive
          </Button>
        </Stack>

        <Typography color='text.secondary' sx={{ fontSize: 12, mt: 3 }}>
          Location information provided by Wikipedia.
        </Typography>
      </Box>
    </Container>
  );
}