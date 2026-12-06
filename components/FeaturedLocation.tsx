'use client';

import { Box, Card, CardMedia, CardContent, Typography, Button, Stack, Chip } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ShuffleIcon from '@mui/icons-material/Shuffle';
import PublicIcon from '@mui/icons-material/Public';
import ExploreIcon from '@mui/icons-material/Explore';
import type { Location } from '@/types/location';
import { FavoriteButton } from '@/components/FavoriteButton';
import { ImageAttribution } from '@/components/ImageAttribution';

interface FeaturedLocationProps {
  location: Location;
  onDiscover: () => void;
}

export function FeaturedLocation({ location, onDiscover }: FeaturedLocationProps) {
  const mapUrl = `https://www.google.com/maps?q=${location.latitude},${location.longitude}`;
  const wikiUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(location.wiki_title.replace(/ /g, '_'))}`;

  return (
    <Card sx={{ overflow: 'hidden', borderRadius: 4, border: 1, borderColor: 'divider', boxShadow: 'none' }}>
      <Box sx={{ position: 'relative', height: { xs: 320, md: 480 }, overflow: 'hidden' }}>
        {location.image ? (
          <CardMedia component='img' image={location.image} alt={location.name} sx={{ height: '100%', width: '100%', objectFit: 'cover' }} />
        ) : (
          <Box sx={{ height: '100%', bgcolor: 'background.default', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <PublicIcon sx={{ fontSize: 100, color: 'text.secondary' }} />
          </Box>
        )}

        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.35) 45%, transparent 80%)', pointerEvents: 'none' }} />

        <Chip icon={<ExploreIcon />} label='Featured discovery' sx={{ position: 'absolute', top: 20, left: 20, bgcolor: 'rgba(0,0,0,0.65)', color: '#fff', backdropFilter: 'blur(8px)', '& .MuiChip-icon': { color: '#63C7B2' } }} />

        <Box sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, p: { xs: 3, md: 4 } }}>
          <Typography sx={{ color: '#63C7B2', fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', mb: 1 }}>
            {location.category}
          </Typography>

          <Typography variant='h3' component='h2' sx={{ color: '#fff', fontSize: { xs: 32, md: 52 }, fontWeight: 700, lineHeight: 1.15, mb: 2 }}>
            {location.name}
          </Typography>

          <Stack direction='row' spacing={1} sx={{ alignItems: 'center' }}>
            <LocationOnIcon sx={{ color: '#63C7B2', fontSize: 20 }} />

            <Typography sx={{ color: '#E8EDF2', fontSize: { xs: 14, md: 18 } }}>
              {location.country}
            </Typography>
          </Stack>
        </Box>
      </Box>

      <ImageAttribution location={location} />

      <CardContent sx={{ p: { xs: 3, md: 4 } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2 }}>
          <Typography variant='h5' sx={{ fontWeight: 700 }}>
            About this location
          </Typography>

          <FavoriteButton locationId={location.id} />
        </Box>

        <Stack direction='row' spacing={1} sx={{ alignItems: 'center', mb: 3 }}>
          <LocationOnIcon color='primary' fontSize='small' />

          <Typography variant='body2' color='text.secondary' sx={{ fontFamily: 'monospace' }}>
            {location.latitude.toFixed(4)}°, {location.longitude.toFixed(4)}°
          </Typography>
        </Stack>

        <Typography color='text.secondary' sx={{ fontSize: { xs: 15, md: 17 }, lineHeight: 1.9, mb: 2, display: '-webkit-box', WebkitLineClamp: 5, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {location.description || 'No description available.'}
        </Typography>

        <Typography variant='caption' color='text.secondary' sx={{ display: 'block', mb: 4 }}>
          Text from{' '}
          <Box component='a' href={wikiUrl} target='_blank' rel='noopener noreferrer' sx={{ color: 'inherit', textDecoration: 'underline' }}>
            Wikipedia
          </Box>
          {' · '}
          <Box component='a' href='https://creativecommons.org/licenses/by-sa/4.0/' target='_blank' rel='noopener noreferrer' sx={{ color: 'inherit', textDecoration: 'underline' }}>
            CC BY-SA 4.0
          </Box>
        </Typography>

        <Box sx={{ borderTop: 1, borderColor: 'divider', pt: 3 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button variant='contained' size='large' startIcon={<ShuffleIcon />} onClick={onDiscover}>
              Discover another
            </Button>

            <Button variant='outlined' size='large' startIcon={<LocationOnIcon />} href={mapUrl} target='_blank' rel='noopener noreferrer'>
              View on map
            </Button>

            <Button variant='text' size='large' startIcon={<PublicIcon />} href={wikiUrl} target='_blank' rel='noopener noreferrer'>
              Read more
            </Button>
          </Stack>
        </Box>
      </CardContent>
    </Card>
  );
}