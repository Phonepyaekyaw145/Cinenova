export type Movie = {
  id: string;
  title: string;
  description: string | null;
  poster_url: string | null;
  category: string;
  release_year: number | null;
  rating: number | null;
  trailer_url: string | null;
  created_at: string;
};

export const CATEGORIES = [
  "Action",
  "Comedy",
  "Drama",
  "Horror",
  "Sci-Fi",
  "Romance",
  "Animation",
  "Documentary",
] as const;

export type SortOption = "newest" | "title-asc" | "rating-desc" | "year-desc";
