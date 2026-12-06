export interface Location {
  id: string;
  name: string;
  country: string;
  category: string;
  wiki_title: string;
  latitude: number;
  longitude: number;
  description: string;
  image: string | null;
  image_author: string | null;
  image_license: string | null;
  image_source: string | null;
  image_license_url: string | null;
  wiki_updated_at: string | null;
}