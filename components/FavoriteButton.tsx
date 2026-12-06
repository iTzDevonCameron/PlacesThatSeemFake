'use client';

import { useRouter } from 'next/navigation';
import { IconButton, Tooltip } from '@mui/material';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';
import { useAuthContext } from '@/context/authContext';
import { useFavoritesContext } from '@/context/favoritesContext';

interface FavoriteButtonProps {
  locationId: string;
}

export function FavoriteButton({ locationId }: FavoriteButtonProps) {
  const router = useRouter();
  const { user } = useAuthContext();
  const { isFavorite, toggleFavorite, loading, error } = useFavoritesContext();

  const saved = Boolean(user) && isFavorite(locationId);

  const handleFavorite = async () => {
    if (!user) {
      router.push('/login');
      return;
    }

    await toggleFavorite(locationId);
  };

  const label = !user ? 'Log in to save locations' : saved ? 'Remove from archive' : 'Save to archive';

  return (
    <Tooltip title={error || label}>
      <span>
        <IconButton onClick={handleFavorite} disabled={loading} color={saved ? 'primary' : 'default'} aria-label={label} aria-pressed={saved}>
          {saved ? <BookmarkIcon /> : <BookmarkBorderIcon />}
        </IconButton>
      </span>
    </Tooltip>
  );
}