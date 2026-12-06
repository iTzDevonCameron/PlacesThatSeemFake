'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Box, Container, Typography, Button, CircularProgress, Alert, Dialog, DialogContent, IconButton } from '@mui/material';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import ExploreIcon from '@mui/icons-material/Explore';
import CloseIcon from '@mui/icons-material/Close';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { useAuthContext } from '@/context/authContext';
import { useFavoritesContext } from '@/context/favoritesContext';
import { getLocations } from '@/lib/locations';
import { LocationCard } from '@/components/LocationCard';
import { FeaturedLocation } from '@/components/FeaturedLocation';
import type { Location } from '@/types/location';

function getRandomLocation(locations: Location[], currentId?: string): Location | null {
  const availableLocations = locations.filter((location) => location.id !== currentId);

  if (availableLocations.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * availableLocations.length);

  return availableLocations[randomIndex];
}

function ArchiveCollection() {
  const { favorites, loading: favoritesLoading, error: favoritesError } = useFavoritesContext();

  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;

    async function loadLocations() {
      try {
        const results = await getLocations();

        if (active) setLocations(results);
      } catch (err) {
        if (active) setError(err instanceof Error ? err.message : 'Failed to load locations.');
      } finally {
        if (active) setLoading(false);
      }
    }

    loadLocations();

    return () => {
      active = false;
    };
  }, []);

  const savedLocations = locations.filter((location) => favorites.includes(location.id));

  const categoryCount = new Set(savedLocations.map((location) => location.category)).size;
  const countryCount = new Set(savedLocations.map((location) => location.country)).size;

  const statistics = [
    { value: savedLocations.length, label: 'Saved locations' },
    { value: countryCount, label: 'Countries and regions' },
    { value: categoryCount, label: 'Unique categories' },
  ];

  const discoverLocation = () => {
    const location = getRandomLocation(savedLocations, selectedLocation?.id);

    if (location) setSelectedLocation(location);
  };

  if (loading || favoritesLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error || favoritesError) {
    return <Alert severity='error'>{error || favoritesError}</Alert>;
  }

  return (
    <>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: { xs: 1, md: 3 }, mb: 5 }}>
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

      {savedLocations.length === 0 ? (
        <Box sx={{ textAlign: 'center', bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 4, py: 8, px: 3 }}>
          <BookmarkBorderIcon color='primary' sx={{ fontSize: 72, mb: 2 }} />

          <Typography variant='h4' sx={{ fontWeight: 700, mb: 2 }}>
            Every collection starts somewhere.
          </Typography>

          <Typography color='text.secondary' sx={{ maxWidth: 450, mx: 'auto', lineHeight: 1.8, mb: 4 }}>
            You haven&apos;t saved any locations yet. Explore the collection and bookmark the places that make you question reality.
          </Typography>

          <Button component={Link} href='/explore' variant='contained' size='large' startIcon={<ExploreIcon />}>
            Start exploring
          </Button>
        </Box>
      ) : (
        <>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <BookmarkIcon color='primary' />

              <Typography variant='h5' sx={{ fontWeight: 700 }}>
                Saved discoveries
              </Typography>
            </Box>

            <Button component={Link} href='/explore' startIcon={<ExploreIcon />}>
              Discover more
            </Button>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
            {savedLocations.map((location) => (
              <LocationCard key={location.id} location={location} onSelect={setSelectedLocation} />
            ))}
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
    </>
  );
}

export default function Archive() {
  const { user, loading: authLoading } = useAuthContext();

  return (
    <Container maxWidth='lg' sx={{ py: { xs: 4, md: 6 } }}>
      <Box sx={{ mb: 5 }}>
        <Typography color='primary' sx={{ fontSize: 12, letterSpacing: 4, mb: 2 }}>
          THE GLOBAL ARCHIVE / PERSONAL COLLECTION
        </Typography>

        <Typography variant='h1' sx={{ fontSize: { xs: 40, md: 64 }, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.1, mb: 2 }}>
          Your personal{' '}
          <Box component='span' sx={{ color: 'primary.main' }}>
            archive.
          </Box>
        </Typography>

        <Typography color='text.secondary' sx={{ fontSize: { xs: 16, md: 18 }, maxWidth: 650, lineHeight: 1.8 }}>
          A collection of extraordinary places that captured your curiosity. Save your discoveries and revisit them whenever you want.
        </Typography>
      </Box>

      {authLoading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
          <CircularProgress />
        </Box>
      ) : !user ? (
        <Box sx={{ textAlign: 'center', bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 4, py: 10, px: 3 }}>
          <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 90, height: 90, borderRadius: '50%', bgcolor: 'background.default', border: 1, borderColor: 'divider', mb: 3 }}>
            <LockOutlinedIcon color='primary' sx={{ fontSize: 42 }} />
          </Box>

          <Typography variant='h4' sx={{ fontWeight: 700, mb: 2 }}>
            Your discoveries await.
          </Typography>

          <Typography color='text.secondary' sx={{ maxWidth: 450, mx: 'auto', lineHeight: 1.8, mb: 4 }}>
            Log in or create an account to build your own collection of extraordinary places.
          </Typography>

          <Button component={Link} href='/login' variant='contained' size='large' sx={{ px: 4 }}>
            Log in or sign up
          </Button>
        </Box>
      ) : (
        <ArchiveCollection key={user.id} />
      )}
    </Container>
  );
}