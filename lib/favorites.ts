import { supabase } from '@/lib/supabase';

export async function getFavorites(userId: string): Promise<string[]> {
  const { data, error } = await supabase.from('favorites').select('location_id').eq('user_id', userId);
  if (error) throw new Error(error.message);
  return (data ?? []).map((favorite) => favorite.location_id);
}

export async function addFavorite(userId: string, locationId: string): Promise<void> {
  const { error } = await supabase.from('favorites').insert({
    user_id: userId,
    location_id: locationId,
  });
  if (error) throw new Error(error.message);
}

export async function removeFavorite(userId: string, locationId: string): Promise<void> {
  const { error } = await supabase.from('favorites').delete().eq('user_id', userId).eq('location_id', locationId);
  if (error) throw new Error(error.message);
}