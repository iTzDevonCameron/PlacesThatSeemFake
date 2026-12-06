import { supabase } from '@/lib/supabase';
import type { Location } from '@/types/location';

export async function getLocations(): Promise<Location[]> {
  const { data, error } = await supabase.from('locations').select('*');

  if (error) throw new Error(error.message);

  return data ?? [];
}