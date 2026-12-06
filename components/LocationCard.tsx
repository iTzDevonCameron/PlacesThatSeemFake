'use client';

import { Box, Card, CardMedia, CardContent, Typography, Button, IconButton, Tooltip, Chip, Stack } from '@mui/material';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PublicIcon from '@mui/icons-material/Public';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import type { Location } from '@/types/location';
import { FavoriteButton } from '@/components/FavoriteButton';
import { ImageAttribution } from '@/components/ImageAttribution';

interface LocationCardProps {
  location: Location;
  onSelect: (location: Location) => void;
}

export function LocationCard({ location, onSelect }: LocationCardProps) {
  const mapUrl = `https://www.google.com/maps?q=${location.latitude},${location.longitude}`;
  const wikiUrl = `https://en.wikipedia.org/wiki/${encodeURIComponent(location.wiki_title.replace(/ /g, '_'))}`;

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: 3, border: 1, borderColor: 'divider', boxShadow: 'none', transition: 'transform 0.25s, border-color 0.25s, box-shadow 0.25s', '&:hover': { transform: 'translateY(-5px)', borderColor: 'primary.main', boxShadow: 4 }, '&:hover .location-image': { transform: 'scale(1.05)' } }}>
      <Box sx={{ position: 'relative', height: 220, overflow: 'hidden' }}>
        {location.image ? (
          <CardMedia className='location-image' component='img' image={location.image} alt={location.name} loading='lazy' sx={{ height: '100%', width: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }} />
        ) : (
          <Box sx={{ height: '100%', bgcolor: 'background.default', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <PublicIcon sx={{ fontSize: 56, color: 'text.secondary' }} />
          </Box>
        )}

        <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.4), transparent 60%)', pointerEvents: 'none' }} />

        <Chip label={location.category} size='small' sx={{ position: 'absolute', top: 12, left: 12, bgcolor: 'rgba(0,0,0,0.75)', color: '#63C7B2', backdropFilter: 'blur(8px)', fontWeight: 500 }} />
      </Box>

      <ImageAttribution location={location} />

      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 1 }}>
          <Typography variant='h6' component='h3' sx={{ fontWeight: 700, lineHeight: 1.3 }}>
            {location.name}
          </Typography>

          <FavoriteButton locationId={location.id} />
        </Box>

        <Stack direction='row' spacing={0.5} sx={{ alignItems: 'center', mb: 2 }}>
          <LocationOnIcon color='primary' sx={{ fontSize: 16 }} />

          <Typography variant='body2' color='text.secondary'>
            {location.country}
          </Typography>
        </Stack>

        <Typography variant='body2' color='text.secondary' sx={{ lineHeight: 1.8, mb: 1, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {location.description || 'No description available.'}
        </Typography>

        <Typography variant='caption' color='text.secondary' sx={{ mb: 3 }}>
          Text from{' '}
          <Box component='a' href={wikiUrl} target='_blank' rel='noopener noreferrer' sx={{ color: 'inherit', textDecoration: 'underline' }}>
            Wikipedia
          </Box>
          {' · '}
          <Box component='a' href='https://creativecommons.org/licenses/by-sa/4.0/' target='_blank' rel='noopener noreferrer' sx={{ color: 'inherit', textDecoration: 'underline' }}>
            CC BY-SA 4.0
          </Box>
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto', pt: 2, borderTop: 1, borderColor: 'divider' }}>
          <Button onClick={() => onSelect(location)} size='small' endIcon={<ArrowForwardIcon />} sx={{ px: 0 }}>
            Explore location
          </Button>

          <Tooltip title='View on map'>
            <IconButton href={mapUrl} target='_blank' rel='noopener noreferrer' color='primary' aria-label='View on map'>
              <LocationOnIcon />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );
}