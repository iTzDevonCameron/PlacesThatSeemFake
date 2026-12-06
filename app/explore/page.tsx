'use client';

import { useEffect, useState } from 'react';
import { Box, Container, Typography, TextField, InputAdornment, Chip, CircularProgress, Alert, Dialog, DialogContent, IconButton, Button } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import CloseIcon from '@mui/icons-material/Close';
import TravelExploreIcon from '@mui/icons-material/TravelExplore';
import FilterListIcon from '@mui/icons-material/FilterList';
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

export default function Explore() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [search, setSearch] = useState('');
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
    const query = search.toLowerCase().trim();

    const matchesSearch =
      location.name.toLowerCase().includes(query) ||
      location.country.toLowerCase().includes(query) ||
      location.category.toLowerCase().includes(query);

    const matchesCategory =
      category === 'All locations' || location.category === category;

    return matchesSearch && matchesCategory;
  });

  const clearFilters = () => {
    setSearch('');
    setCategory('All locations');
  };

  const discoverLocation = () => {
    const location = getRandomLocation(filteredLocations, selectedLocation?.id);

    if (location) setSelectedLocation(location);
  };

  return (
    <Container maxWidth='lg' sx={{ py: { xs: 4, md: 6 } }}>
      <Box sx={{ mb: 5 }}>
        <Typography color='primary' sx={{ fontSize: 12, letterSpacing: 4, mb: 2 }}>
          THE GLOBAL ARCHIVE / COLLECTION
        </Typography>

        <Typography variant='h1' sx={{ fontSize: { xs: 40, md: 64 }, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1.1, mb: 2 }}>
          Explore the{' '}
          <Box component='span' sx={{ color: 'primary.main' }}>
            unknown.
          </Box>
        </Typography>

        <Typography color='text.secondary' sx={{ fontSize: { xs: 16, md: 18 }, maxWidth: 650, lineHeight: 1.8 }}>
          Browse our collection of extraordinary places. Search by name, country, or category to discover a different side of reality.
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
          <Box sx={{ bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 3, p: { xs: 2, md: 3 }, mb: 4 }}>
            <TextField
              fullWidth
              placeholder='Search locations, countries, or categories...'
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              slotProps={{
                htmlInput: {
                  'aria-label': 'Search locations',
                },
                input: {
                  startAdornment: (
                    <InputAdornment position='start'>
                      <SearchIcon color='primary' />
                    </InputAdornment>
                  ),
                  endAdornment: search && (
                    <InputAdornment position='end'>
                      <IconButton onClick={() => setSearch('')} aria-label='Clear search' size='small'>
                        <CloseIcon fontSize='small' />
                      </IconButton>
                    </InputAdornment>
                  ),
                },
              }}
              sx={{ mb: 3, '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: 'background.default' } }}
            />

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <FilterListIcon color='primary' fontSize='small' />

              <Typography variant='body2' sx={{ fontWeight: 600 }}>
                Filter by category
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {categories.map((item) => (
                <Chip key={item} label={item} onClick={() => setCategory(item)} color={category === item ? 'primary' : 'default'} variant={category === item ? 'filled' : 'outlined'} aria-pressed={category === item} sx={{ px: 0.5, py: 2, fontWeight: 500 }} />
              ))}
            </Box>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <TravelExploreIcon color='primary' fontSize='small' />

              <Typography color='text.secondary' variant='body2' role='status'>
                Showing {filteredLocations.length} of {locations.length} locations
              </Typography>
            </Box>

            {(search || category !== 'All locations') && (
              <Button size='small' onClick={clearFilters} startIcon={<CloseIcon />}>
                Clear filters
              </Button>
            )}
          </Box>

          {filteredLocations.length > 0 ? (
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' }, gap: 3 }}>
              {filteredLocations.map((location) => (
                <LocationCard key={location.id} location={location} onSelect={setSelectedLocation} />
              ))}
            </Box>
          ) : (
            <Box sx={{ textAlign: 'center', bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 3, py: 8, px: 3 }}>
              <TravelExploreIcon color='primary' sx={{ fontSize: 64, mb: 2 }} />

              <Typography variant='h5' sx={{ fontWeight: 700, mb: 1 }}>
                No locations found
              </Typography>

              <Typography color='text.secondary' sx={{ mb: 3 }}>
                {locations.length === 0
                  ? 'There are no locations in the collection yet.'
                  : 'Try a different search or select another category.'}
              </Typography>

              {(search || category !== 'All locations') && (
                <Button variant='outlined' onClick={clearFilters}>
                  Clear all filters
                </Button>
              )}
            </Box>
          )}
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