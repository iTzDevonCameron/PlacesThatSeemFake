import { Box, Typography, Link } from '@mui/material';
import type { Location } from '@/types/location';

interface ImageAttributionProps {
  location: Location;
}

export function ImageAttribution({ location }: ImageAttributionProps) {
  if (!location.image || !location.image_author || !location.image_license) return null;

  const author = location.image_author.replace(/<[^>]*>/g, '').trim();

  return (
    <Box sx={{ px: 2, py: 1 }}>
      <Typography variant='caption' color='text.secondary'>
        Image: {author}
        {' · '}
        <Link href={location.image_license_url || location.image_source || undefined} target='_blank' rel='noopener noreferrer' color='inherit'>
          {location.image_license}
        </Link>
        {location.image_source && (
          <>
            {' · '}
            <Link href={location.image_source} target='_blank' rel='noopener noreferrer' color='inherit'>
              Source
            </Link>
          </>
        )}
      </Typography>
    </Box>
  );
}