'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { useAuthContext } from '@/context/authContext';
import { getFavorites, addFavorite, removeFavorite } from '@/lib/favorites';

interface FavoritesContextType {
  favorites: string[];
  loading: boolean;
  error: string;
  isFavorite: (locationId: string) => boolean;
  toggleFavorite: (locationId: string) => Promise<void>;
}

interface FavoritesState {
  userId: string | null;
  favorites: string[];
  error: string;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesContextProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuthContext();

  const userId = user?.id ?? null;

  const [state, setState] = useState<FavoritesState>({
    userId: null,
    favorites: [],
    error: '',
  });

  const [updating, setUpdating] = useState(false);

  const favorites = state.userId === userId && userId ? state.favorites : [];
  const error = state.userId === userId && userId ? state.error : '';
  const loading = authLoading || Boolean(userId && state.userId !== userId) || updating;

  useEffect(() => {
    if (authLoading || !userId) return;

    let active = true;

    async function loadFavorites() {
      if (!userId) return;

      try {
        const results = await getFavorites(userId);

        if (active) {
          setState({
            userId,
            favorites: results,
            error: '',
          });
        }
      } catch (err) {
        if (active) {
          setState({
            userId,
            favorites: [],
            error: err instanceof Error ? err.message : 'Failed to load favorites.',
          });
        }
      }
    }

    loadFavorites();

    return () => {
      active = false;
    };
  }, [userId, authLoading]);

  const isFavorite = (locationId: string) => {
    return favorites.includes(locationId);
  };

  const toggleFavorite = async (locationId: string) => {
    if (!userId || loading) return;

    setUpdating(true);

    try {
      const saved = favorites.includes(locationId);

      if (saved) {
        await removeFavorite(userId, locationId);
      } else {
        await addFavorite(userId, locationId);
      }

      setState((previous) => {
        if (previous.userId !== userId) return previous;

        return {
          ...previous,
          favorites: saved
            ? previous.favorites.filter((id) => id !== locationId)
            : [...previous.favorites, locationId],
          error: '',
        };
      });
    } catch (err) {
      setState((previous) => {
        if (previous.userId !== userId) return previous;

        return {
          ...previous,
          error: err instanceof Error ? err.message : 'Failed to update favorites.',
        };
      });
    } finally {
      setUpdating(false);
    }
  };

  return (
    <FavoritesContext.Provider value={{ favorites, loading, error, isFavorite, toggleFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavoritesContext() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavoritesContext must be used within FavoritesContextProvider.');
  }

  return context;
}